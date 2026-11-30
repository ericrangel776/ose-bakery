-- OSE stored procedures: the checkout rules that a CHECK constraint can't express.
-- Load after schema.sql:  mysql -uroot ose < procedures.sql
USE ose;
DELIMITER //

-- ------------------------------------------------------------------------------------
-- place_pending_order
-- Called at "Reserve stock & create pending order". The browser sends only WHAT the
-- customer wants (variant ids, quantities, box contents); every price is looked up here,
-- so an edited browser cart can't change what anyone pays.
--
-- p_items JSON, one element per cart line, either
--   {"variant_id": 7, "qty": 2}
--   {"qty": 1, "box": {"type": "custom"|"random", "slot_count": 6, "name": "My box",
--                      "items": [{"variant_id": 1, "qty": 3}, {"variant_id": 2, "qty": 3}]}}
--   {"qty": 1, "box": {"type": "premade", "template_id": 1}}   -- contents come from the template
--
-- All stock is reserved in one transaction: UPDATE ... WHERE stock >= needed. If any line
-- can't be reserved, nothing is reserved and the error names the sold-out variant ids.
-- ------------------------------------------------------------------------------------
CREATE PROCEDURE place_pending_order(
    IN  p_customer_id   INT,
    IN  p_items         JSON,
    IN  p_requested_date DATE,
    IN  p_time_window   VARCHAR(20),
    IN  p_address       VARCHAR(255),
    IN  p_delivery_fee  DECIMAL(10,2),
    IN  p_tax_rate      DECIMAL(6,4),
    OUT p_order_id      INT,
    OUT p_lookup_token  CHAR(32))
BEGIN
    DECLARE v_physical INT DEFAULT 0;
    DECLARE v_lead     INT DEFAULT 0;
    DECLARE v_limited  INT DEFAULT 0;
    DECLARE v_reserved INT DEFAULT 0;
    DECLARE v_subtotal DECIMAL(10,2) DEFAULT 0;
    DECLARE v_fee      DECIMAL(10,2) DEFAULT 0;
    DECLARE v_tax      DECIMAL(10,2) DEFAULT 0;
    DECLARE v_is_guest BOOLEAN;
    DECLARE v_active   BOOLEAN;
    DECLARE v_msg      VARCHAR(128);
    DECLARE i INT DEFAULT 1;
    DECLARE n INT DEFAULT 0;
    DECLARE v_box INT;
    DECLARE EXIT HANDLER FOR SQLEXCEPTION BEGIN ROLLBACK; RESIGNAL; END;

    SELECT is_guest, is_active INTO v_is_guest, v_active FROM customer WHERE customer_id = p_customer_id;
    IF v_active IS NULL OR NOT v_active THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Customer not found or inactive';
    END IF;
    IF p_items IS NULL OR JSON_LENGTH(p_items) = 0 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Cart is empty';
    END IF;

    DROP TEMPORARY TABLE IF EXISTS t_line;
    DROP TEMPORARY TABLE IF EXISTS t_box_item;
    DROP TEMPORARY TABLE IF EXISTS t_need;
    CREATE TEMPORARY TABLE t_line (
        line_no INT PRIMARY KEY, variant_id INT NULL, qty INT NULL,
        box_type VARCHAR(10) NULL, template_id INT NULL, slot_count INT NULL,
        box_name VARCHAR(100) NULL, unit_price DECIMAL(10,2) NULL);
    CREATE TEMPORARY TABLE t_box_item (line_no INT, variant_id INT, qty INT, PRIMARY KEY (line_no, variant_id));
    CREATE TEMPORARY TABLE t_need (variant_id INT PRIMARY KEY, qty INT NOT NULL);

    INSERT INTO t_line (line_no, variant_id, qty, box_type, template_id, slot_count, box_name)
    SELECT j.line_no, j.variant_id, j.qty, j.box_type, j.template_id, j.slot_count, j.box_name
    FROM JSON_TABLE(p_items, '$[*]' COLUMNS (
        line_no     FOR ORDINALITY,
        variant_id  INT          PATH '$.variant_id'       NULL ON EMPTY,
        qty         INT          PATH '$.qty'              NULL ON EMPTY,
        box_type    VARCHAR(10)  PATH '$.box.type'         NULL ON EMPTY,
        template_id INT          PATH '$.box.template_id'  NULL ON EMPTY,
        slot_count  INT          PATH '$.box.slot_count'   NULL ON EMPTY,
        box_name    VARCHAR(100) PATH '$.box.name'         NULL ON EMPTY)) j;

    IF EXISTS (SELECT 1 FROM t_line
               WHERE (variant_id IS NULL) = (box_type IS NULL) OR qty IS NULL OR qty <= 0
                  OR (box_type IS NOT NULL AND box_type NOT IN ('custom','premade','random'))) THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Each cart line must be one product or one box, with qty > 0';
    END IF;

    -- Pre-made boxes: size and contents always come from an active template (client items ignored)
    IF EXISTS (SELECT 1 FROM t_line l LEFT JOIN box_template t ON t.template_id = l.template_id
               WHERE l.box_type = 'premade' AND (t.template_id IS NULL OR NOT t.is_active)) THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Pre-made box template is missing or inactive';
    END IF;
    UPDATE t_line l JOIN box_template t ON t.template_id = l.template_id
       SET l.slot_count = t.max_items, l.box_name = COALESCE(l.box_name, t.template_name)
     WHERE l.box_type = 'premade';
    UPDATE t_line SET template_id = NULL WHERE box_type IN ('custom','random');

    INSERT INTO t_box_item (line_no, variant_id, qty)
    SELECT j.line_no, j.variant_id, SUM(j.qty)
    FROM JSON_TABLE(p_items, '$[*]' COLUMNS (
        line_no FOR ORDINALITY,
        box_type VARCHAR(10) PATH '$.box.type' NULL ON EMPTY,
        NESTED PATH '$.box.items[*]' COLUMNS (
            variant_id INT PATH '$.variant_id' NULL ON EMPTY,
            qty        INT PATH '$.qty'        NULL ON EMPTY))) j
    WHERE j.variant_id IS NOT NULL AND j.box_type IN ('custom','random')
    GROUP BY j.line_no, j.variant_id;

    INSERT INTO t_box_item (line_no, variant_id, qty)
    SELECT l.line_no, ti.variant_id, ti.quantity
      FROM t_line l JOIN template_item ti ON ti.template_id = l.template_id
     WHERE l.box_type = 'premade';

    IF EXISTS (SELECT 1 FROM t_box_item WHERE qty IS NULL OR qty <= 0) THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Box item quantities must be > 0';
    END IF;
    IF EXISTS (SELECT 1 FROM t_line WHERE box_type IS NOT NULL AND (slot_count IS NULL OR slot_count NOT IN (4,6,8,12,24,48))) THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Box size must be 4, 6, 8, 12, 24 or 48';
    END IF;
    -- Every box must be filled exactly (the "All slots filled?" check, enforced on the server)
    IF EXISTS (SELECT 1 FROM t_line l
               LEFT JOIN (SELECT line_no, SUM(qty) s FROM t_box_item GROUP BY line_no) b ON b.line_no = l.line_no
               WHERE l.box_type IS NOT NULL AND COALESCE(b.s, 0) <> l.slot_count) THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Every box must be filled exactly to its size';
    END IF;
    -- Only cookies and cupcakes go in boxes
    IF EXISTS (SELECT 1 FROM t_box_item b JOIN product_variant v ON v.variant_id = b.variant_id
               JOIN product p ON p.product_id = v.product_id
               WHERE p.product_type NOT IN ('cookie','cupcake')) THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Only cookies and cupcakes can go in a box';
    END IF;
    -- Everything must exist, be available, and not be archived
    IF EXISTS (SELECT 1 FROM (SELECT variant_id FROM t_line WHERE variant_id IS NOT NULL
                              UNION SELECT variant_id FROM t_box_item) u
               LEFT JOIN product_variant v ON v.variant_id = u.variant_id
               LEFT JOIN product p ON p.product_id = v.product_id
               WHERE v.variant_id IS NULL OR NOT v.is_available OR p.is_archived) THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'An item in the cart is no longer available';
    END IF;
    -- Guests can't buy premium recipes (current product decision)
    IF v_is_guest AND EXISTS (SELECT 1 FROM t_line l JOIN product_variant v ON v.variant_id = l.variant_id
                              JOIN product p ON p.product_id = v.product_id WHERE p.product_type = 'recipe') THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Sign in to buy recipes';
    END IF;

    -- Delivery date: required for physical orders, at least the longest lead time away
    SELECT COUNT(*) INTO v_physical FROM t_line l
      LEFT JOIN product_variant v ON v.variant_id = l.variant_id
      LEFT JOIN product p ON p.product_id = v.product_id
     WHERE l.box_type IS NOT NULL OR p.product_type <> 'recipe';
    SELECT COALESCE(MAX(p.lead_time_days), 0) INTO v_lead
      FROM (SELECT variant_id FROM t_line WHERE variant_id IS NOT NULL
            UNION SELECT variant_id FROM t_box_item) u
      JOIN product_variant v ON v.variant_id = u.variant_id
      JOIN product p ON p.product_id = v.product_id;
    IF v_physical = 0 THEN
        IF p_requested_date IS NOT NULL OR p_address IS NOT NULL THEN
            SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Recipe-only orders have no delivery date or address';
        END IF;
        SET v_fee = 0;
    ELSE
        IF p_requested_date IS NULL OR p_address IS NULL OR p_address = '' THEN
            SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Delivery date and address are required';
        END IF;
        IF p_requested_date < CURDATE() + INTERVAL v_lead DAY THEN
            SET v_msg = CONCAT('Earliest delivery date is ', CURDATE() + INTERVAL v_lead DAY);
            SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = v_msg;
        END IF;
        SET v_fee = COALESCE(p_delivery_fee, 0);
    END IF;

    -- Server-side prices: variants at their current price, boxes = sum of their pieces
    UPDATE t_line l JOIN product_variant v ON v.variant_id = l.variant_id
       SET l.unit_price = v.price WHERE l.variant_id IS NOT NULL;
    UPDATE t_line l JOIN (SELECT b.line_no, SUM(b.qty * v.price) s
                            FROM t_box_item b JOIN product_variant v ON v.variant_id = b.variant_id
                           GROUP BY b.line_no) x ON x.line_no = l.line_no
       SET l.unit_price = x.s;
    SELECT SUM(unit_price * qty) INTO v_subtotal FROM t_line;
    SET v_tax = ROUND(v_subtotal * COALESCE(p_tax_rate, 0), 2);

    -- How many of each variant this order needs (boxes count their pieces x box qty)
    INSERT INTO t_need (variant_id, qty)
    SELECT variant_id, SUM(qty) FROM t_line WHERE variant_id IS NOT NULL GROUP BY variant_id;
    INSERT INTO t_need (variant_id, qty)
    SELECT b.variant_id, SUM(b.qty * l.qty) FROM t_box_item b JOIN t_line l ON l.line_no = b.line_no
     GROUP BY b.variant_id
    ON DUPLICATE KEY UPDATE qty = t_need.qty + VALUES(qty);

    START TRANSACTION;
        SELECT COUNT(*) INTO v_limited FROM product_variant v JOIN t_need t ON t.variant_id = v.variant_id
         WHERE v.stock_quantity IS NOT NULL;
        -- The reservation. InnoDB locks each row it updates and re-checks the WHERE against
        -- the latest committed stock, so two shoppers can never both take the last one.
        UPDATE product_variant v JOIN t_need t ON t.variant_id = v.variant_id
           SET v.stock_quantity = v.stock_quantity - t.qty
         WHERE v.stock_quantity IS NOT NULL AND v.stock_quantity >= t.qty;
        SET v_reserved = ROW_COUNT();
        IF v_reserved <> v_limited THEN
            ROLLBACK;
            SELECT LEFT(CONCAT('Sold out: ', GROUP_CONCAT(v.variant_id ORDER BY v.variant_id)), 128) INTO v_msg
              FROM product_variant v JOIN t_need t ON t.variant_id = v.variant_id
             WHERE v.stock_quantity IS NOT NULL AND v.stock_quantity < t.qty;
            SET v_msg = COALESCE(v_msg, 'Some items just sold out');
            SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = v_msg;
        END IF;

        SET p_lookup_token = LOWER(HEX(RANDOM_BYTES(16)));
        INSERT INTO customer_order (customer_id, requested_date, time_window, delivery_address,
                                    subtotal, delivery_fee, tax, total, order_lookup_token)
        VALUES (p_customer_id,
                IF(v_physical = 0, NULL, p_requested_date),
                IF(v_physical = 0, NULL, p_time_window),
                IF(v_physical = 0, NULL, p_address),
                v_subtotal, v_fee, v_tax, v_subtotal + v_fee + v_tax, p_lookup_token);
        SET p_order_id = LAST_INSERT_ID();

        SELECT MAX(line_no) INTO n FROM t_line;
        WHILE i <= n DO
            IF (SELECT box_type FROM t_line WHERE line_no = i) IS NOT NULL THEN
                INSERT INTO catering_box (template_id, box_type, box_name, slot_count, box_price)
                SELECT template_id, box_type, box_name, slot_count, unit_price FROM t_line WHERE line_no = i;
                SET v_box = LAST_INSERT_ID();
                INSERT INTO box_item (box_id, variant_id, quantity)
                SELECT v_box, variant_id, qty FROM t_box_item WHERE line_no = i;
                INSERT INTO order_item (order_id, box_id, quantity, unit_price)
                SELECT p_order_id, v_box, qty, unit_price FROM t_line WHERE line_no = i;
            ELSE
                INSERT INTO order_item (order_id, variant_id, quantity, unit_price)
                SELECT p_order_id, variant_id, qty, unit_price FROM t_line WHERE line_no = i;
            END IF;
            SET i = i + 1;
        END WHILE;
    COMMIT;
END//

-- ------------------------------------------------------------------------------------
-- cancel_order: "Cancel order & release stock" (customer gives up on payment) and the
-- 30-minute cleanup. Only unpaid orders can be cancelled here; paid orders get refunds.
-- ------------------------------------------------------------------------------------
CREATE PROCEDURE cancel_order(IN p_order_id INT)
BEGIN
    DECLARE v_status VARCHAR(20);
    DECLARE EXIT HANDLER FOR SQLEXCEPTION BEGIN ROLLBACK; RESIGNAL; END;
    START TRANSACTION;
        SELECT order_status INTO v_status FROM customer_order WHERE order_id = p_order_id FOR UPDATE;
        IF v_status IS NULL OR v_status <> 'pending_payment' THEN
            SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Only unpaid orders can be cancelled';
        END IF;
        UPDATE product_variant v
          JOIN (SELECT variant_id, SUM(quantity) q FROM order_item
                 WHERE order_id = p_order_id AND variant_id IS NOT NULL GROUP BY variant_id) x
            ON x.variant_id = v.variant_id
           SET v.stock_quantity = v.stock_quantity + x.q
         WHERE v.stock_quantity IS NOT NULL;
        UPDATE product_variant v
          JOIN (SELECT bi.variant_id, SUM(bi.quantity * oi.quantity) q
                  FROM order_item oi JOIN box_item bi ON bi.box_id = oi.box_id
                 WHERE oi.order_id = p_order_id GROUP BY bi.variant_id) x
            ON x.variant_id = v.variant_id
           SET v.stock_quantity = v.stock_quantity + x.q
         WHERE v.stock_quantity IS NOT NULL;
        UPDATE customer_order SET order_status = 'cancelled' WHERE order_id = p_order_id;
    COMMIT;
END//

-- Scheduled job (every few minutes): cancel unpaid orders older than p_minutes.
CREATE PROCEDURE release_expired_orders(IN p_minutes INT, OUT p_cancelled INT)
BEGIN
    DECLARE v_done BOOLEAN DEFAULT FALSE;
    DECLARE v_id INT;
    DECLARE c CURSOR FOR SELECT order_id FROM customer_order
                          WHERE order_status = 'pending_payment'
                            AND order_date < NOW() - INTERVAL p_minutes MINUTE;
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET v_done = TRUE;
    SET p_cancelled = 0;
    OPEN c;
    read_loop: LOOP
        FETCH c INTO v_id;
        IF v_done THEN LEAVE read_loop; END IF;
        CALL cancel_order(v_id);
        SET p_cancelled = p_cancelled + 1;
    END LOOP;
    CLOSE c;
END//

-- ------------------------------------------------------------------------------------
-- mark_order_paid: called when Stripe confirms the payment. If the order was already
-- cancelled (payment arrived after the 30-minute cleanup) this fails and the app refunds.
-- ------------------------------------------------------------------------------------
CREATE PROCEDURE mark_order_paid(IN p_order_id INT, IN p_amount DECIMAL(10,2),
                                 IN p_method VARCHAR(30), IN p_provider_id VARCHAR(100))
BEGIN
    DECLARE v_status VARCHAR(20);
    DECLARE v_total DECIMAL(10,2);
    DECLARE EXIT HANDLER FOR SQLEXCEPTION BEGIN ROLLBACK; RESIGNAL; END;
    START TRANSACTION;
        SELECT order_status, total INTO v_status, v_total
          FROM customer_order WHERE order_id = p_order_id FOR UPDATE;
        IF v_status IS NULL OR v_status <> 'pending_payment' THEN
            SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Order is not awaiting payment (refund this charge)';
        END IF;
        IF p_amount <> v_total THEN
            SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Payment amount does not match order total';
        END IF;
        INSERT INTO payment (order_id, amount, payment_method, provider_payment_id, payment_status, paid_at)
        VALUES (p_order_id, p_amount, p_method, p_provider_id, 'succeeded', NOW());
        UPDATE customer_order
           SET order_status = IF(requested_date IS NULL, 'delivered', 'paid')  -- recipe-only: emailed now
         WHERE order_id = p_order_id;
    COMMIT;
END//

-- ------------------------------------------------------------------------------------
-- Guest checkout: reuse the guest record for this email, or create one.
-- Never touches a registered account, even if the email matches one.
-- ------------------------------------------------------------------------------------
CREATE PROCEDURE find_or_create_guest(IN p_email VARCHAR(255), IN p_first VARCHAR(50),
                                      IN p_last VARCHAR(50), IN p_phone VARCHAR(20), OUT p_customer_id INT)
BEGIN
    SET p_customer_id = NULL;
    SELECT customer_id INTO p_customer_id FROM customer
     WHERE email = LOWER(TRIM(p_email)) AND is_guest AND is_active
     ORDER BY customer_id LIMIT 1;
    IF p_customer_id IS NULL THEN
        INSERT INTO customer (email, first_name, last_name, phone, is_guest)
        VALUES (LOWER(TRIM(p_email)), p_first, p_last, p_phone, TRUE);
        SET p_customer_id = LAST_INSERT_ID();
    ELSE
        UPDATE customer SET first_name = p_first, last_name = p_last, phone = p_phone
         WHERE customer_id = p_customer_id;
    END IF;
END//

-- ------------------------------------------------------------------------------------
-- Email verification and password reset. The app emails a random token and stores only
-- its SHA-256 hash; a token works once and only before it expires.
-- On verify_email, the account is marked verified and any guest orders placed with the
-- same email move onto it (this is how "add a password to save your account" works).
-- ------------------------------------------------------------------------------------
CREATE PROCEDURE use_auth_token(IN p_raw_token VARCHAR(100), IN p_purpose VARCHAR(20), OUT p_customer_id INT)
BEGIN
    DECLARE v_token_id INT;
    DECLARE EXIT HANDLER FOR SQLEXCEPTION BEGIN ROLLBACK; RESIGNAL; END;
    START TRANSACTION;
        SELECT token_id, customer_id INTO v_token_id, p_customer_id
          FROM auth_token
         WHERE token_hash = SHA2(p_raw_token, 256) AND purpose = p_purpose
           AND used_at IS NULL AND expires_at > NOW()
         FOR UPDATE;
        IF v_token_id IS NULL THEN
            SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Link is invalid, expired or already used';
        END IF;
        UPDATE auth_token SET used_at = NOW() WHERE token_id = v_token_id;
        IF p_purpose = 'verify_email' THEN
            UPDATE customer SET email_verified_at = NOW() WHERE customer_id = p_customer_id;
            UPDATE customer_order o
              JOIN customer g ON g.customer_id = o.customer_id
              JOIN customer c ON c.customer_id = p_customer_id
               SET o.customer_id = c.customer_id
             WHERE g.is_guest AND g.email = c.email AND NOT c.is_guest;
            UPDATE customer g JOIN customer c ON c.customer_id = p_customer_id
               SET g.is_active = FALSE
             WHERE g.is_guest AND g.email = c.email AND NOT c.is_guest;
        END IF;
    COMMIT;
END//

-- Login lockout: 5 failures locks the account for 15 minutes.
CREATE PROCEDURE record_login(IN p_customer_id INT, IN p_success BOOLEAN)
BEGIN
    IF p_success THEN
        UPDATE customer SET failed_login_count = 0, locked_until = NULL WHERE customer_id = p_customer_id;
    ELSE
        UPDATE customer
           SET failed_login_count = failed_login_count + 1,
               -- MySQL applies SET left to right, so failed_login_count is already incremented here
               locked_until = IF(failed_login_count >= 5, NOW() + INTERVAL 15 MINUTE, locked_until)
         WHERE customer_id = p_customer_id;
    END IF;
END//

DELIMITER ;
