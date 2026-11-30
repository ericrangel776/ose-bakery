-- OSE online bakery: database schema (MySQL 8.0.16+)
-- Matches OSE_ERD_v3.png. Rules MySQL can't enforce by itself are marked "APP RULE"
-- and are handled in the stored procedures below or in the application.

DROP DATABASE IF EXISTS ose;
CREATE DATABASE ose CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE ose;

-- ---------------------------------------------------------------- people
CREATE TABLE customer (
  customer_id        INT AUTO_INCREMENT PRIMARY KEY,
  first_name         VARCHAR(50),
  last_name          VARCHAR(50),
  email              VARCHAR(255) NOT NULL,
  -- Guests share emails freely; registered accounts must be unique.
  -- MySQL has no partial unique index, so this generated column is NULL for guests
  -- (UNIQUE allows many NULLs) and equals email for registered accounts.
  registered_email   VARCHAR(255) GENERATED ALWAYS AS (IF(is_guest, NULL, email)) STORED,
  password_hash      VARCHAR(255),
  phone              VARCHAR(20),
  is_guest           BOOLEAN NOT NULL DEFAULT FALSE,
  email_verified_at  DATETIME,
  is_active          BOOLEAN NOT NULL DEFAULT TRUE,
  failed_login_count INT NOT NULL DEFAULT 0,
  locked_until       DATETIME,
  created_at         DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_customer_registered_email (registered_email),
  KEY ix_customer_email (email),
  -- registered accounts need a password; guests have none
  CONSTRAINT ck_customer_password CHECK (is_guest OR password_hash IS NOT NULL),
  CONSTRAINT ck_customer_guest_nopw CHECK (NOT is_guest OR password_hash IS NULL)
);

CREATE TABLE auth_token (
  token_id    INT AUTO_INCREMENT PRIMARY KEY,
  customer_id INT NOT NULL,
  purpose     ENUM('verify_email','reset_password') NOT NULL,
  token_hash  CHAR(64) NOT NULL,          -- SHA-256 of the token; the raw token is only in the email
  expires_at  DATETIME NOT NULL,
  used_at     DATETIME,
  UNIQUE KEY uq_token_hash (token_hash),
  CONSTRAINT fk_token_customer FOREIGN KEY (customer_id) REFERENCES customer(customer_id) ON DELETE CASCADE
);

CREATE TABLE admin (
  admin_id           INT AUTO_INCREMENT PRIMARY KEY,
  first_name         VARCHAR(50),
  last_name          VARCHAR(50),
  email              VARCHAR(255) NOT NULL UNIQUE,
  password_hash      VARCHAR(255) NOT NULL,
  role               ENUM('owner','staff') NOT NULL DEFAULT 'staff',
  failed_login_count INT NOT NULL DEFAULT 0,
  locked_until       DATETIME
);

-- ---------------------------------------------------------------- catalog
CREATE TABLE allergen (
  allergen_id   INT AUTO_INCREMENT PRIMARY KEY,
  allergen_name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE customer_allergen (
  customer_id INT NOT NULL,
  allergen_id INT NOT NULL,
  PRIMARY KEY (customer_id, allergen_id),
  CONSTRAINT fk_ca_customer FOREIGN KEY (customer_id) REFERENCES customer(customer_id) ON DELETE CASCADE,
  CONSTRAINT fk_ca_allergen FOREIGN KEY (allergen_id) REFERENCES allergen(allergen_id) ON DELETE RESTRICT
);

CREATE TABLE product (
  product_id      INT AUTO_INCREMENT PRIMARY KEY,
  product_name    VARCHAR(100) NOT NULL,
  description     TEXT,
  product_type    ENUM('cookie','cupcake','cake','kit','supply','recipe') NOT NULL,
  image_url       VARCHAR(255),
  recipe_file_key VARCHAR(255),          -- private storage key, never a public URL
  lead_time_days  INT NOT NULL DEFAULT 0,
  is_archived     BOOLEAN NOT NULL DEFAULT FALSE,
  CONSTRAINT ck_product_lead CHECK (lead_time_days >= 0),
  CONSTRAINT ck_product_recipe CHECK ((product_type = 'recipe') = (recipe_file_key IS NOT NULL))
);

CREATE TABLE product_variant (
  variant_id     INT AUTO_INCREMENT PRIMARY KEY,
  product_id     INT NOT NULL,
  variant_label  VARCHAR(30) NOT NULL,   -- 'Single', 'Dozen', '8 in', 'Standard', 'PDF'
  price          DECIMAL(10,2) NOT NULL,
  stock_quantity INT,                    -- NULL = made to order / unlimited (cakes, recipes)
  is_available   BOOLEAN NOT NULL DEFAULT TRUE,
  UNIQUE KEY uq_variant_label (product_id, variant_label),
  CONSTRAINT fk_variant_product FOREIGN KEY (product_id) REFERENCES product(product_id) ON DELETE RESTRICT,
  CONSTRAINT ck_variant_price CHECK (price >= 0),
  CONSTRAINT ck_variant_stock CHECK (stock_quantity IS NULL OR stock_quantity >= 0)
);

CREATE TABLE product_allergen (
  product_id  INT NOT NULL,
  allergen_id INT NOT NULL,
  level       ENUM('contains','may_contain') NOT NULL DEFAULT 'contains',
  PRIMARY KEY (product_id, allergen_id),
  CONSTRAINT fk_pa_product  FOREIGN KEY (product_id)  REFERENCES product(product_id)   ON DELETE CASCADE,
  CONSTRAINT fk_pa_allergen FOREIGN KEY (allergen_id) REFERENCES allergen(allergen_id) ON DELETE RESTRICT
);

CREATE TABLE tag (
  tag_id       INT AUTO_INCREMENT PRIMARY KEY,
  tag_name     VARCHAR(50) NOT NULL,
  tag_category VARCHAR(30) NOT NULL,     -- 'flavor', 'occasion', 'diet', ...
  UNIQUE KEY uq_tag (tag_category, tag_name)
);

CREATE TABLE product_tag (
  product_id INT NOT NULL,
  tag_id     INT NOT NULL,
  PRIMARY KEY (product_id, tag_id),
  CONSTRAINT fk_pt_product FOREIGN KEY (product_id) REFERENCES product(product_id) ON DELETE CASCADE,
  CONSTRAINT fk_pt_tag     FOREIGN KEY (tag_id)     REFERENCES tag(tag_id)         ON DELETE CASCADE
);

-- ---------------------------------------------------------------- boxes
CREATE TABLE box_template (
  template_id   INT AUTO_INCREMENT PRIMARY KEY,
  admin_id      INT NOT NULL,
  template_name VARCHAR(100) NOT NULL,
  max_items     INT NOT NULL,
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  CONSTRAINT fk_template_admin FOREIGN KEY (admin_id) REFERENCES admin(admin_id) ON DELETE RESTRICT,
  CONSTRAINT ck_template_size CHECK (max_items IN (4, 6, 8, 12, 24, 48))
);

CREATE TABLE template_item (
  template_id INT NOT NULL,
  variant_id  INT NOT NULL,
  quantity    INT NOT NULL,
  PRIMARY KEY (template_id, variant_id),
  CONSTRAINT fk_ti_template FOREIGN KEY (template_id) REFERENCES box_template(template_id) ON DELETE CASCADE,
  CONSTRAINT fk_ti_variant  FOREIGN KEY (variant_id)  REFERENCES product_variant(variant_id) ON DELETE RESTRICT,
  CONSTRAINT ck_ti_qty CHECK (quantity > 0)
);

-- A catering box is created only when an order is placed (the cart lives in the browser),
-- so every box belongs to exactly one order line.
CREATE TABLE catering_box (
  box_id      INT AUTO_INCREMENT PRIMARY KEY,
  template_id INT,                       -- NULL for custom and random boxes
  box_type    ENUM('custom','premade','random') NOT NULL,
  box_name    VARCHAR(100),
  slot_count  INT NOT NULL,
  box_price   DECIMAL(10,2) NOT NULL,
  CONSTRAINT fk_box_template FOREIGN KEY (template_id) REFERENCES box_template(template_id) ON DELETE RESTRICT,
  CONSTRAINT ck_box_size  CHECK (slot_count IN (4, 6, 8, 12, 24, 48)),
  CONSTRAINT ck_box_type  CHECK ((box_type = 'premade') = (template_id IS NOT NULL)),
  CONSTRAINT ck_box_price CHECK (box_price >= 0)
);

CREATE TABLE box_item (
  box_id     INT NOT NULL,
  variant_id INT NOT NULL,
  quantity   INT NOT NULL,
  PRIMARY KEY (box_id, variant_id),
  CONSTRAINT fk_bi_box     FOREIGN KEY (box_id)     REFERENCES catering_box(box_id)       ON DELETE CASCADE,
  CONSTRAINT fk_bi_variant FOREIGN KEY (variant_id) REFERENCES product_variant(variant_id) ON DELETE RESTRICT,
  CONSTRAINT ck_bi_qty CHECK (quantity > 0)
);

-- ---------------------------------------------------------------- orders
CREATE TABLE customer_order (
  order_id           INT AUTO_INCREMENT PRIMARY KEY,
  customer_id        INT NOT NULL,
  order_status       ENUM('pending_payment','paid','baking','ready','out_for_delivery',
                          'delivered','cancelled','refunded') NOT NULL DEFAULT 'pending_payment',
  order_date         DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  requested_date     DATE,               -- NULL for recipe-only orders
  time_window        VARCHAR(20),
  delivery_address   VARCHAR(255),       -- NULL for recipe-only orders
  subtotal           DECIMAL(10,2) NOT NULL,
  delivery_fee       DECIMAL(10,2) NOT NULL DEFAULT 0,
  tax                DECIMAL(10,2) NOT NULL DEFAULT 0,
  total              DECIMAL(10,2) NOT NULL,
  order_lookup_token CHAR(32) NOT NULL,
  UNIQUE KEY uq_order_token (order_lookup_token),
  KEY ix_order_status_date (order_status, order_date),
  CONSTRAINT fk_order_customer FOREIGN KEY (customer_id) REFERENCES customer(customer_id) ON DELETE RESTRICT,
  CONSTRAINT ck_order_total CHECK (total = subtotal + delivery_fee + tax),
  CONSTRAINT ck_order_delivery CHECK ((requested_date IS NULL) = (delivery_address IS NULL))
);

-- ORDER_ITEM: exactly one of variant_id / box_id. MySQL forbids a CHECK on a column that
-- also has a foreign-key referential action, so these FKs use the default (NO ACTION =
-- refuse the delete), which is exactly the "never delete ordered products" rule we want.
CREATE TABLE order_item (
  order_item_id INT AUTO_INCREMENT PRIMARY KEY,
  order_id      INT NOT NULL,
  variant_id    INT,
  box_id        INT,
  quantity      INT NOT NULL,
  unit_price    DECIMAL(10,2) NOT NULL,
  UNIQUE KEY uq_order_item_box (box_id),
  CONSTRAINT fk_oi_order   FOREIGN KEY (order_id)   REFERENCES customer_order(order_id),
  CONSTRAINT fk_oi_variant FOREIGN KEY (variant_id) REFERENCES product_variant(variant_id),
  CONSTRAINT fk_oi_box     FOREIGN KEY (box_id)     REFERENCES catering_box(box_id),
  CONSTRAINT ck_oi_one_kind CHECK ((variant_id IS NULL) <> (box_id IS NULL)),
  CONSTRAINT ck_oi_qty   CHECK (quantity > 0),
  CONSTRAINT ck_oi_price CHECK (unit_price >= 0)
);

CREATE TABLE payment (
  payment_id          INT AUTO_INCREMENT PRIMARY KEY,
  order_id            INT NOT NULL,
  amount              DECIMAL(10,2) NOT NULL,
  payment_method      VARCHAR(30),       -- e.g. 'card visa 4242' (brand + last 4 only)
  provider_payment_id VARCHAR(100),      -- Stripe PaymentIntent id, needed for refunds
  payment_status      ENUM('pending','succeeded','failed','refunded') NOT NULL DEFAULT 'pending',
  paid_at             DATETIME,
  UNIQUE KEY uq_provider_payment (provider_payment_id),
  CONSTRAINT fk_payment_order FOREIGN KEY (order_id) REFERENCES customer_order(order_id) ON DELETE RESTRICT,
  CONSTRAINT ck_payment_amount CHECK (amount > 0)
);
