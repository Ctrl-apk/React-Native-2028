# Assignment 7 — Seed and Query a Real Campus Catalogue

## Summary
Created the CampusStore seed dataset (6 original campus categories, 18 distinct products with odd-count categories for grid testing) and the 7 required SQL query exercises.

## Deliverables
- [database/seed.sql](../../database/seed.sql)
- [database/queries.sql](../../database/queries.sql)

## Implemented Requirements
- **Categories (6):** `Stationery`, `Campus Snacks`, `Study Gear`, `Bottles & Sippers`, `Hostel & Room`, `Tech Accessories`.
- **Products (18):** Dynamic `category_id` resolution via `JOIN public.category`, with odd-count categories (3 items each in `Campus Snacks`, `Study Gear`, `Bottles & Sippers`, and `Hostel & Room`), numeric prices, meaningful pack sizes, and labeled temporary raster placeholders where used.
- **SQL Exercises (`database/queries.sql`):**
  1. List all categories and all products.
  2. Filter products by resolved category ID.
  3. Case-insensitive partial name search (`ILIKE`).
  4. Products priced below ₹100 and ascending price sort.
  5. `JOIN` products with category names.
  6. `LEFT JOIN` + `GROUP BY` product counts per category (including 0-product categories).
  7. Targeted `UPDATE ... WHERE ... RETURNING` image update + verification `SELECT`.

## Submission Checklist
- [x] `database/seed.sql` and `database/queries.sql` created
- [ ] Run `database/seed.sql` and `database/queries.sql` in your Supabase SQL Editor
- [ ] Add 2 screenshots (seeded rows & SQL query results)
- [ ] Attach 30–60s demo recording link
