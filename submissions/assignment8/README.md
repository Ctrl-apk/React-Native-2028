# Assignment 8 — Secure and Test the CampusStore Data API

## Summary
Configured strict read-only permissions (`GRANT SELECT`, RLS enabled, `SELECT`-only policies) for `anon` and `authenticated` roles and documented redacted Postman verification requests.

## Deliverables
- [database/permissions.sql](../../database/permissions.sql)
- [database/postman-tests.md](../../database/postman-tests.md)

## Implemented Requirements
- Revokes all privileges from `PUBLIC`, `anon`, and `authenticated`, then grants `USAGE` on `public` and `SELECT` on `public.category` and `public.products`.
- Enables RLS and creates read-only policies (`USING (true)` for `category` and `USING (is_available = true)` for `products`).
- Includes inspection queries (`pg_tables`, `pg_policies`, `has_table_privilege`).
- Documents Postman `GET` requests, denied guest `PATCH` test (`401`/`403`), `is_available` visibility verification, and the distinction between Data API exposure, SQL `GRANT`s, and RLS policies.

## Submission Checklist
- [x] `database/permissions.sql` and `database/postman-tests.md` created (no secrets committed)
- [ ] Run `database/permissions.sql` in Supabase and execute Postman tests
- [ ] Add 2 screenshots (Postman 200 GET & 401/403 denied PATCH)
- [ ] Attach 30–60s demo recording link
