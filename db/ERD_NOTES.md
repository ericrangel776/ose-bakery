# OSE ERD: rules the diagram doesn't show

Reference notes for `OSE_ERD_v3.png`. Every rule below is enforced in `schema.sql` / `procedures.sql` and covered by `test_schema.py` (49/49 passing on MySQL 8.0).

## Business rules

- **ORDER_ITEM:** exactly one of `variant_id` or `box_id` is set (CHECK). Each catering box is on exactly one order line (`box_id` UNIQUE).
- **Products and variants:** every PRODUCT has at least one PRODUCT_VARIANT (Single, Dozen, 8 in, PDF). Price and stock live on the variant; `stock_quantity` NULL means made to order (no stock limit).
- **Stock reservation:** stock is reserved when the pending order is created, in one transaction, with `UPDATE ... WHERE stock_quantity >= needed`. Any shortfall rolls everything back.
- **Abandoned checkouts:** unpaid orders older than 30 minutes are cancelled and their stock released (scheduled job, `release_expired_orders`).
- **Guests:** guests are CUSTOMER rows with `is_guest = TRUE` and no password. `registered_email = IF(is_guest, NULL, email)` is UNIQUE, so only registered emails must be unique.
- **Account verification:** guest orders move to an account only after that email is verified (AUTH_TOKEN). Tokens are stored as SHA-256 hashes, expire, and work once.
- **Login lockout:** 5 failed logins lock the account for 15 minutes.
- **Boxes:** BOX_ITEM quantities add up to `slot_count`; `slot_count` and `max_items` are 4, 6, 8, 12, 24 or 48; only cookies and cupcakes go in boxes; pre-made boxes copy their template.
- **Delivery date:** `requested_date` is at least today + the longest `lead_time_days` in the order. `requested_date` and `delivery_address` are NULL only for recipe-only orders.
- **Totals:** `total = subtotal + delivery_fee + tax` (CHECK). All prices are recalculated on the server; the browser cart is never trusted.
- **Recipes:** recipe files are private (`recipe_file_key`); emails contain signed links that expire.
- **Deleting:** products are archived (`is_archived`), never deleted. Order lines block deleting anything they reference.

## Fixed value lists (ENUMs)

| Column | Allowed values |
|---|---|
| `customer_order.order_status` | pending_payment, paid, baking, ready, out_for_delivery, delivered, cancelled, refunded |
| `payment.payment_status` | pending, succeeded, failed, refunded |
| `product.product_type` | cookie, cupcake, cake, kit, supply, recipe |
| `catering_box.box_type` | custom, premade, random |
| `product_allergen.level` | contains, may_contain |
| `auth_token.purpose` | verify_email, reset_password |
| `admin.role` | owner, staff |
