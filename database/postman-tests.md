# Assignment 8 — Data API & Postman Verification Guide

Use Postman with your own Supabase development project. Never commit actual project URLs, publishable keys, secret keys, or database passwords.

## Postman Environment Variables (Redacted Placeholders)

- `SUPABASE_URL`: `https://<your-project-ref>.supabase.co`
- `SUPABASE_PUBLISHABLE_KEY`: `<your_sb_publishable_key>`

Set **Auth** to **No Auth** and add header:
- `apikey`: `{{SUPABASE_PUBLISHABLE_KEY}}`

---

## 1. Read Verification Requests (Expected: `200 OK`)

| Test | Method & URL | Expected Result |
|---|---|---|
| All categories | `GET {{SUPABASE_URL}}/rest/v1/category?select=*` | JSON array of 6 campus categories |
| All available products | `GET {{SUPABASE_URL}}/rest/v1/products?select=*` | JSON array of available campus products |
| Products by category | `GET {{SUPABASE_URL}}/rest/v1/products?select=*&category_id=eq.<actual_category_id>` | JSON array of only matching category items |
| Price filter & sort | `GET {{SUPABASE_URL}}/rest/v1/products?select=*&price=lt.100&order=price.asc` | Products priced below ₹100 sorted ascending |
| Partial name search | `GET {{SUPABASE_URL}}/rest/v1/products?select=*&name=ilike.*notebook*` | Matching notebook product(s) |

## 2. Denied Guest Write Test (Expected: `401 Unauthorized` or `403 Forbidden`)

Attempt a no-op price update using the public publishable key (`anon` role):

- **Method:** `PATCH`
- **URL:** `{{SUPABASE_URL}}/rest/v1/products?id=eq.<actual_product_id>`
- **Headers:**
  - `apikey`: `{{SUPABASE_PUBLISHABLE_KEY}}`
  - `Content-Type`: `application/json`
- **Body:**
  ```json
  { "price": 1 }
  ```
- **Expected Response:** HTTP `401` or `403` (`permission denied for table products`). Re-running `GET {{SUPABASE_URL}}/rest/v1/products?id=eq.<actual_product_id>&select=id,name,price` confirms the price is unchanged.

## 3. Availability RLS Verification (`is_available`)

1. In Supabase Table Editor, set `is_available = false` on one test product.
2. Send `GET {{SUPABASE_URL}}/rest/v1/products?select=*` — the disabled product no longer appears in public reads.
3. Restore `is_available = true` on that product and verify it reappears.

## 4. Security Layer Distinction

1. **Table Exposure (Data API settings):** Controls whether PostgREST exposes `public.category` and `public.products` as HTTP `/rest/v1/...` endpoints.
2. **Database Grants (`GRANT` / `REVOKE`):** Controls which SQL operations (`SELECT`, `INSERT`, `UPDATE`, `DELETE`) the `anon` and `authenticated` roles are allowed to execute on a table.
3. **Row Level Security (RLS Policies):** Evaluates row-by-row visibility rules (`USING (is_available = true)`) even when `SELECT` is granted. Both `GRANT` and RLS must permit a request for data to be returned, while `secret`/`service_role` keys bypass RLS and must never enter the Expo client bundle.
