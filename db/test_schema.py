"""Tests for the OSE schema: each test tries to break one rule and checks MySQL stops it.
Run: python3 test_schema.py   (needs a local MySQL 8 with schema.sql + procedures.sql loaded)"""
import json, hashlib, subprocess, threading, datetime as dt
import mysql.connector

def conn():
    return mysql.connector.connect(user="root", database="ose", autocommit=True, unix_socket="/var/run/mysqld/mysqld.sock")

def reload():
    for f in ["schema.sql", "procedures.sql"]:
        subprocess.run(f"mysql -uroot {'ose' if f != 'schema.sql' else ''} < {f}", shell=True, check=True)

results = []
def check(name, ok, detail=""):
    results.append((name, ok)); print(("PASS " if ok else "FAIL ") + name + (f"  [{detail}]" if detail else ""))

def fails(c, sql, args=()):
    try:
        c.cursor().execute(sql, args); return False, ""
    except mysql.connector.Error as e:
        return True, e.msg

def call(c, proc, args):
    cur = c.cursor(); out = cur.callproc(proc, args); return out

def place(c, cust, items, date=None, window=None, addr=None, fee=5.00, tax=0.1025):
    out = call(c, "place_pending_order", (cust, json.dumps(items), date, window, addr, fee, tax, 0, ""))
    return out[7], out[8]

def try_place(c, *a, **k):
    try:
        return True, place(c, *a, **k)
    except mysql.connector.Error as e:
        return False, e.msg

def stock(c, vid):
    cur = c.cursor(); cur.execute("SELECT stock_quantity FROM product_variant WHERE variant_id=%s", (vid,)); return cur.fetchone()[0]

# ------------------------------------------------------------------ seed data
reload()
c = conn(); cur = c.cursor()
cur.execute("INSERT INTO admin (first_name,last_name,email,password_hash,role) VALUES ('Mia','Owner','owner@ose.test','x','owner')")
cur.execute("INSERT INTO allergen (allergen_name) VALUES ('Dairy'),('Eggs'),('Gluten'),('Tree nuts')")
prods = [  # name, type, lead, recipe key
    ("Chocolate Chip", "cookie", 0, None), ("Snickerdoodle", "cookie", 0, None),
    ("Red Velvet Cake", "cake", 2, None), ("Cookie Baking Kit", "kit", 0, None),
    ("Classic Snickerdoodles Recipe", "recipe", 0, "recipes/snickerdoodle-v1.pdf"),
    ("Vanilla Cupcake", "cupcake", 1, None)]
for p in prods:
    cur.execute("INSERT INTO product (product_name, product_type, lead_time_days, recipe_file_key) VALUES (%s,%s,%s,%s)", p)
variants = [  # product_id, label, price, stock
    (1, "Single", 3.00, 30), (1, "Dozen", 30.00, 5), (2, "Single", 3.00, 30),
    (3, "6 in", 25.00, None), (3, "8 in", 35.00, None), (4, "Standard", 18.00, 1),
    (5, "PDF", 4.99, None), (6, "Single", 4.00, 24)]
for v in variants:
    cur.execute("INSERT INTO product_variant (product_id, variant_label, price, stock_quantity) VALUES (%s,%s,%s,%s)", v)
# variant ids: 1 choc single, 2 choc dozen, 3 snick single, 4 cake 6in, 5 cake 8in, 6 kit, 7 recipe pdf, 8 cupcake single
cur.execute("INSERT INTO product_allergen VALUES (1,1,'contains'),(1,4,'may_contain'),(3,1,'contains')")
cur.execute("INSERT INTO box_template (admin_id, template_name, max_items) VALUES (1, 'Valentine Heart', 24)")
cur.execute("INSERT INTO template_item VALUES (1,1,12),(1,3,12)")
cur.execute("INSERT INTO customer (email, first_name, password_hash, is_guest, email_verified_at) VALUES ('eric@ose.test','Eric','hash',FALSE,NOW())")
reg = cur.lastrowid
out = call(c, "find_or_create_guest", ("Guest@Example.com ", "Gia", "Guest", "555", 0)); guest = out[4]
future = (dt.date.today() + dt.timedelta(days=3)).isoformat()

# ------------------------------------------------------------------ 1. overselling
print("\n-- Overselling (last kit, two buyers at the same moment)")
ok_count, errs = [], []
def buyer():
    cc = conn()
    r = try_place(cc, reg, [{"variant_id": 6, "qty": 1}], future, "10-12", "1 Main St")
    (ok_count if r[0] else errs).append(r[1])
ts = [threading.Thread(target=buyer) for _ in range(2)]
[t.start() for t in ts]; [t.join() for t in ts]
check("exactly one of two simultaneous buyers gets the last kit", len(ok_count) == 1 and len(errs) == 1, errs[0] if errs else "")
check("kit stock is 0, never negative", stock(c, 6) == 0)
r = try_place(c, reg, [{"variant_id": 6, "qty": 1}], future, "10-12", "1 Main St")
check("sold-out error names the variant", (not r[0]) and "Sold out: 6" in r[1], r[1])

print("\n-- Overselling stress test (10 buyers, 5 dozen boxes)")
wins = []
def buyer2():
    r = try_place(conn(), reg, [{"variant_id": 2, "qty": 1}], future, "10-12", "1 Main St")
    if r[0]: wins.append(1)
ts = [threading.Thread(target=buyer2) for _ in range(10)]
[t.start() for t in ts]; [t.join() for t in ts]
check("10 buyers for 5 in stock: exactly 5 orders succeed", len(wins) == 5, f"{len(wins)} succeeded")
check("dozen stock ends at 0", stock(c, 2) == 0)

# ------------------------------------------------------------------ 2. boxes
print("\n-- Build-a-Box")
r = try_place(c, reg, [{"qty": 1, "box": {"type": "custom", "slot_count": 6, "items": [{"variant_id": 1, "qty": 5}]}}], future, "10-12", "1 Main St")
check("box with an empty slot is refused", not r[0] and "filled exactly" in r[1], r[1])
r = try_place(c, reg, [{"qty": 1, "box": {"type": "custom", "slot_count": 5, "items": [{"variant_id": 1, "qty": 5}]}}], future, "10-12", "1 Main St")
check("box size 5 is refused", not r[0] and "4, 6, 8, 12, 24 or 48" in r[1], r[1])
r = try_place(c, reg, [{"qty": 1, "box": {"type": "custom", "slot_count": 6, "items": [{"variant_id": 1, "qty": 3}, {"variant_id": 6, "qty": 3}]}}], future, "10-12", "1 Main St")
check("a kit can't go in a box", not r[0] and "cookies and cupcakes" in r[1], r[1])
before1, before3 = stock(c, 1), stock(c, 3)
r = try_place(c, reg, [{"qty": 2, "price": 0.01, "box": {"type": "custom", "slot_count": 6, "name": "Party",
                         "items": [{"variant_id": 1, "qty": 4}, {"variant_id": 3, "qty": 2}]}}], future, "2-4", "1 Main St")
check("full custom box is accepted", r[0], str(r[1]))
oid = r[1][0]
cur.execute("SELECT oi.unit_price, oi.quantity, b.box_price, b.slot_count FROM order_item oi JOIN catering_box b USING (box_id) WHERE oi.order_id=%s", (oid,))
up, q, bp, sc = cur.fetchone()
check("box price is the sum of its pieces ($18), browser 'price' ignored", float(up) == 18.0 and float(bp) == 18.0, f"{up}")
check("2 boxes reserve 8 choc chip + 4 snickerdoodle", stock(c, 1) == before1 - 8 and stock(c, 3) == before3 - 4)
cur.execute("SELECT subtotal, delivery_fee, tax, total FROM customer_order WHERE order_id=%s", (oid,))
sub, fee, tax, tot = cur.fetchone()
check("totals computed on the server ($36 + $5 + 10.25% tax)", float(sub) == 36 and float(fee) == 5 and float(tax) == 3.69 and float(tot) == 44.69, f"{sub} {fee} {tax} {tot}")
r = try_place(c, reg, [{"qty": 1, "box": {"type": "premade", "template_id": 1, "items": [{"variant_id": 6, "qty": 24}]}}], future, "2-4", "1 Main St")
cur.execute("SELECT b.slot_count, SUM(bi.quantity) FROM order_item oi JOIN catering_box b USING (box_id) JOIN box_item bi USING (box_id) WHERE oi.order_id=%s GROUP BY b.box_id", (r[1][0],))
sc, filled = cur.fetchone()
check("pre-made box uses the template (24 pieces), ignores items sent by the browser", r[0] and sc == 24 and filled == 24)
check("premade box must point to a template (CHECK)", fails(c, "INSERT INTO catering_box (box_type, slot_count, box_price) VALUES ('premade', 6, 10)")[0])

# ------------------------------------------------------------------ 3. delivery date / lead time
print("\n-- Delivery date and lead time")
tomorrow = (dt.date.today() + dt.timedelta(days=1)).isoformat()
r = try_place(c, reg, [{"variant_id": 5, "qty": 1}], tomorrow, "10-12", "1 Main St")
check("cake (2-day lead) can't be delivered tomorrow", not r[0] and "Earliest delivery date" in r[1], r[1])
r = try_place(c, reg, [{"variant_id": 5, "qty": 1}], future, "10-12", "1 Main St")
check("cake in 3 days is accepted (made to order, no stock limit)", r[0])
r = try_place(c, reg, [{"variant_id": 1, "qty": 1}], None, None, None)
check("physical order without a date/address is refused", not r[0] and "required" in r[1], r[1])

# ------------------------------------------------------------------ 4. recipes
print("\n-- Recipes")
r = try_place(c, reg, [{"variant_id": 7, "qty": 1}], future, "10-12", "1 Main St")
check("recipe-only order can't have a delivery date", not r[0] and "Recipe-only" in r[1], r[1])
r = try_place(c, reg, [{"variant_id": 7, "qty": 1}])
check("recipe-only order: no date, address or delivery fee", r[0])
rid = r[1][0]
cur.execute("SELECT delivery_fee, total FROM customer_order WHERE order_id=%s", (rid,))
fee, tot = cur.fetchone()
check("recipe order total = $4.99 + tax, no delivery fee", float(fee) == 0 and float(tot) == 5.50, f"{fee} {tot}")
r = try_place(c, guest, [{"variant_id": 7, "qty": 1}])
check("guest can't buy a recipe", not r[0] and "Sign in" in r[1], r[1])
check("a non-recipe product can't have a recipe file (CHECK)",
      fails(c, "INSERT INTO product (product_name, product_type, recipe_file_key) VALUES ('X','cookie','a.pdf')")[0])

# ------------------------------------------------------------------ 5. payment
print("\n-- Payment")
call(c, "mark_order_paid", (rid, 5.50, "card visa 4242", "pi_test_1"))
cur.execute("SELECT order_status FROM customer_order WHERE order_id=%s", (rid,))
check("paid recipe-only order goes straight to delivered", cur.fetchone()[0] == "delivered")
try:
    call(c, "mark_order_paid", (oid, 1.00, "card", "pi_test_2")); bad = False
except mysql.connector.Error as e:
    bad = "does not match" in e.msg
check("payment for the wrong amount is refused", bad)
before = stock(c, 1)
call(c, "cancel_order", (oid,))
check("cancelling an unpaid order puts its box stock back", stock(c, 1) == before + 8)
try:
    call(c, "mark_order_paid", (oid, 44.69, "card", "pi_test_3")); late = False
except mysql.connector.Error as e:
    late = "refund" in e.msg
check("payment arriving after cancellation is refused (app refunds it)", late)
try:
    call(c, "cancel_order", (rid,)); cx = False
except mysql.connector.Error as e:
    cx = "unpaid" in e.msg
check("a paid order can't be cancelled through the unpaid path", cx)

print("\n-- Abandoned checkout cleanup")
r = try_place(c, reg, [{"variant_id": 1, "qty": 2}], future, "10-12", "1 Main St")
old_id = r[1][0]; before = stock(c, 1)
cur.execute("UPDATE customer_order SET order_date = NOW() - INTERVAL 31 MINUTE WHERE order_id=%s", (old_id,))
out = call(c, "release_expired_orders", (30, 0))
cur.execute("SELECT order_status FROM customer_order WHERE order_id=%s", (old_id,))
check("unpaid order older than 30 min is cancelled and stock released", cur.fetchone()[0] == "cancelled" and stock(c, 1) == before + 2, f"cancelled {out[1]}")

# ------------------------------------------------------------------ 6. accounts
print("\n-- Accounts and guests")
check("two registered accounts can't share an email",
      fails(c, "INSERT INTO customer (email, password_hash, is_guest) VALUES ('eric@ose.test','h',FALSE)")[0])
out = call(c, "find_or_create_guest", ("eric@ose.test", "Imposter", "", "", 0))
check("guest checkout with a registered email makes a separate guest record", out[4] not in (reg, None))
out2 = call(c, "find_or_create_guest", ("guest@example.com", "Gia", "G", "555", 0))
check("same guest email reuses the same guest record", out2[4] == guest)
check("registered account needs a password (CHECK)", fails(c, "INSERT INTO customer (email, is_guest) VALUES ('a@b.c', FALSE)")[0])
check("guest record can't have a password (CHECK)", fails(c, "INSERT INTO customer (email, is_guest, password_hash) VALUES ('a@b.c', TRUE, 'h')")[0])

print("\n-- Guest saves their account (verify email claims guest orders)")
g_order = place(c, guest, [{"variant_id": 3, "qty": 2}], future, "10-12", "9 Elm St")[0]
cur.execute("INSERT INTO customer (email, first_name, password_hash, is_guest) VALUES ('guest@example.com','Gia','hash2',FALSE)")
new_acct = cur.lastrowid
raw = "tok-abc-123"
cur.execute("INSERT INTO auth_token (customer_id, purpose, token_hash, expires_at) VALUES (%s,'verify_email',SHA2(%s,256), NOW() + INTERVAL 1 DAY)", (new_acct, raw))
cur.execute("SELECT customer_id FROM customer_order WHERE order_id=%s", (g_order,))
check("before verifying, the guest order still belongs to the guest record", cur.fetchone()[0] == guest)
call(c, "use_auth_token", (raw, "verify_email", 0))
cur.execute("SELECT customer_id FROM customer_order WHERE order_id=%s", (g_order,))
check("after verifying, the guest order moves to the new account", cur.fetchone()[0] == new_acct)
try:
    call(c, "use_auth_token", (raw, "verify_email", 0)); reuse = False
except mysql.connector.Error as e:
    reuse = "already used" in e.msg
check("a verification link works only once", reuse)
cur.execute("INSERT INTO auth_token (customer_id, purpose, token_hash, expires_at) VALUES (%s,'reset_password',SHA2('old',256), NOW() - INTERVAL 1 MINUTE)", (reg,))
try:
    call(c, "use_auth_token", ("old", "reset_password", 0)); exp = False
except mysql.connector.Error as e:
    exp = "expired" in e.msg
check("an expired reset link is refused", exp)
cur.execute("SELECT token_hash = SHA2(%s,256), token_hash <> %s, (SELECT COUNT(*) FROM auth_token WHERE token_hash = %s) FROM auth_token WHERE customer_id = %s AND purpose = 'verify_email'", (raw, raw, raw, new_acct))
is_hash, not_raw, raw_rows = cur.fetchone()
check("raw tokens are never stored (only SHA-256 hashes)", is_hash == 1 and not_raw == 1 and raw_rows == 0)

print("\n-- Login lockout")
for _ in range(4): call(c, "record_login", (reg, False))
cur.execute("SELECT locked_until FROM customer WHERE customer_id=%s", (reg,))
check("4 failed logins: not locked yet", cur.fetchone()[0] is None)
call(c, "record_login", (reg, False))
cur.execute("SELECT locked_until > NOW() FROM customer WHERE customer_id=%s", (reg,))
check("5th failed login locks the account for 15 minutes", cur.fetchone()[0] == 1)
call(c, "record_login", (reg, True))
cur.execute("SELECT failed_login_count, locked_until FROM customer WHERE customer_id=%s", (reg,))
check("successful login resets the counter", cur.fetchone() == (0, None))

# ------------------------------------------------------------------ 7. integrity rules
print("\n-- Integrity rules")
check("order line can't be both a product and a box (CHECK)",
      fails(c, "INSERT INTO order_item (order_id, variant_id, box_id, quantity, unit_price) VALUES (%s, 1, 1, 1, 1)", (rid,))[0])
check("order line can't be neither (CHECK)",
      fails(c, "INSERT INTO order_item (order_id, quantity, unit_price) VALUES (%s, 1, 1)", (rid,))[0])
check("one box can't be on two order lines (UNIQUE)",
      fails(c, "INSERT INTO order_item (order_id, box_id, quantity, unit_price) SELECT %s, box_id, 1, 1 FROM order_item WHERE box_id IS NOT NULL LIMIT 1", (rid,))[0])
check("order total must equal subtotal + fee + tax (CHECK)",
      fails(c, "INSERT INTO customer_order (customer_id, subtotal, delivery_fee, tax, total, order_lookup_token) VALUES (%s, 10, 0, 0, 5, 'x')", (reg,))[0])
check("product with orders can't be deleted (archive instead)", fails(c, "DELETE FROM product_variant WHERE variant_id = 1")[0])
cur.execute("UPDATE product SET is_archived = TRUE WHERE product_id = 4")
r = try_place(c, reg, [{"variant_id": 6, "qty": 1}], future, "10-12", "1 Main St")
check("archived product can't be ordered", not r[0] and "no longer available" in r[1], r[1])
check("template size must be one of the six box sizes (CHECK)",
      fails(c, "INSERT INTO box_template (admin_id, template_name, max_items) VALUES (1, 'Bad', 10)")[0])
cur.execute("SELECT COUNT(DISTINCT order_lookup_token) = COUNT(*), MIN(LENGTH(order_lookup_token)) FROM customer_order")
u, ln = cur.fetchone()
check("tracking tokens are unique, 32-character random hex", u == 1 and ln == 32)

passed = sum(ok for _, ok in results)
print(f"\n{passed}/{len(results)} checks passed")
