# CampusStore Mobile

A cross-platform Expo + React Native campus-essentials browsing app backed by Supabase PostgreSQL (Assignments 1–10). Students can browse campus stationery, snacks, study gear, bottles, hostel room essentials, and tech accessories with live server-backed categories and products.

> **Scope note:** CampusStore is a read-only live catalogue at this milestone. The `ADD` button intentionally shows a product-specific placeholder alert (`Cart functionality for <product> is coming next!`) — full cart state and checkout are reserved for the next milestone.

---

## Architecture & Navigation Flow

```text
Root Stack (src/app/_layout.tsx)
 ├── (tabs)/_layout.tsx (NativeTabs / Web Tabs)
 │    ├── index.tsx     -> CampusStore Home (controlled search preview + live category grid)
 │    └── explore.tsx   -> CampusStore Guide (store hours & catalogue overview)
 └── category/[id].tsx  -> Dynamic Category Screen (live category + server-filtered 2-column FlatList)
```

1. **Home (`src/app/(tabs)/index.tsx`)** loads `category` rows from Supabase on mount, displays loading/error/empty states, preserves the controlled search bar preview (`Searching for: ...`), and navigates via `router.push({ pathname: '/category/[id]', params: { id: category.id } })`.
2. **Category Detail (`src/app/category/[id].tsx`)** reads `id` with `useLocalSearchParams`, runs `Promise.all` to fetch the category (`maybeSingle()`) and its matching products (`eq('category_id', categoryId)`), normalizes numeric IDs and prices, and renders a two-column `FlatList` with an invisible layout-only spacer cell when an odd number of products is returned.

---

## Folder Structure

```text
campusstore-mobile/
├── submissions/
│   ├── README.md           # Milestone index (assignment1 through assignment10)
│   ├── assignment1/        # A1 submission summary & checklist
│   ├── ...
│   └── assignment10/       # A10 submission summary & checklist
├── database/
│   ├── schema.sql          # Assignment 6: category & products tables, FKs, checks, RLS
│   ├── seed.sql            # Assignment 7: 6 campus categories + 18 campus products
│   ├── queries.sql         # Assignment 7: 7 SQL filter, join, aggregate & update exercises
│   ├── permissions.sql     # Assignment 8: least-privilege GRANTs & SELECT-only RLS policies
│   └── postman-tests.md    # Assignment 8: redacted Postman verification guide
├── utils/
│   └── supabase.ts         # Nullable Supabase client from EXPO_PUBLIC env vars
├── src/
│   ├── app/
│   │   ├── _layout.tsx
│   │   ├── (tabs)/
│   │   │   ├── _layout.tsx
│   │   │   ├── index.tsx
│   │   │   └── explore.tsx
│   │   └── category/
│   │       └── [id].tsx
│   ├── components/
│   │   ├── CategoryCard.tsx
│   │   └── ProductCard.tsx
│   └── types/
│       ├── category.ts
│       └── product.ts
├── .env.example
├── .gitignore
├── app.json
├── package.json
└── README.md
```

---

## TypeScript Models

- **`src/types/category.ts`**:
  ```ts
  export type Category = {
    id: string;
    name: string;
    image: string;
  };
  ```
- **`src/types/product.ts`**:
  ```ts
  export type Product = {
    id: string;
    name: string;
    image: string;
    category_id: string;
    quantity: string;
    price: number;
  };
  ```

Numeric PostgreSQL `bigint` IDs (`id`, `category_id`) are normalized to `string` at fetch time to match Expo Router dynamic route params, and `numeric(10,2)` prices are converted to `number`.

---

## Database Schema & Relationship

One-to-many relationship: **`public.category` (1) → `public.products` (many)** via `products.category_id REFERENCES public.category(id) ON UPDATE CASCADE ON DELETE RESTRICT`.

- `public.category`: `id` (identity PK), `name` (`UNIQUE NOT NULL`), `image` (`NOT NULL`), `created_at` (`DEFAULT now()`).
- `public.products`: `id` (identity PK), `name` (`NOT NULL`), `category_id` (FK `NOT NULL`), `quantity` (`NOT NULL`), `price` (`numeric(10,2) NOT NULL CHECK (price >= 0)`), `image` (`NOT NULL`), `stock` (`integer DEFAULT 0 CHECK (stock >= 0)`), `is_available` (`boolean DEFAULT true`), `created_at` (`DEFAULT now()`).
- `ON DELETE RESTRICT` prevents deleting a category that still has products.

---

## Security Model (Data API, Grants & RLS)

1. **Public vs. Secret Keys:** The Expo bundle only embeds `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY` (publishable/anon key). Database passwords and `sb_secret` / `service_role` keys are never placed in client code or committed to Git.
2. **Data API Exposure:** Expose `public.category` and `public.products` in Supabase Data API settings.
3. **Least-Privilege Grants:** `database/permissions.sql` revokes all privileges from `PUBLIC`, `anon`, and `authenticated`, then grants `USAGE` on `public` and `SELECT`-only privileges on both catalogue tables.
4. **Row Level Security (RLS):** RLS stays enabled on both tables with `SELECT` policies (`USING (true)` on `category` and `USING (is_available = true)` on `products`). Any client `INSERT`, `UPDATE`, or `DELETE` attempt with the publishable key is rejected (`401`/`403`).

---

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure Supabase environment variables:**
   Copy `.env.example` to `.env` (already ignored by `.gitignore`) and add your own Supabase project credentials:
   ```env
   EXPO_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   EXPO_PUBLIC_SUPABASE_KEY=your_publishable_key
   ```
3. **Initialize Supabase SQL (in Supabase Dashboard → SQL Editor):**
   Run the scripts in order:
   1. `database/schema.sql`
   2. `database/seed.sql`
   3. `database/permissions.sql`
   4. `database/queries.sql` (for SQL verification exercises)
4. **Verify Data API in Postman:**
   Follow `database/postman-tests.md` to test public `GET` queries and confirm guest `PATCH` writes fail.
5. **Run checks & start Expo:**
   ```bash
   npx tsc --noEmit
   npx expo lint
   npx expo start -c
   ```

---

## Test Scenarios & Known Limitations

- **Missing `.env` config:** Home and Category screens display `'Supabase is not configured. Check your .env file.'` without crashing.
- **Controlled Search Preview:** Typing into Home search shows `Searching for: <query>`; tapping `✕` clears it without filtering categories.
- **Live Category Update:** Renaming or updating a category/product in Supabase reflects on Home / Category reopen without source edits.
- **Odd-Count Two-Column Grid:** Categories with 3 products (e.g., Campus Snacks, Study Gear, Bottles & Sippers, Hostel & Room) render equal-width cards using a UI-only spacer cell while header counts show the exact product total.
- **Empty vs. Invalid Category:** A valid category with 0 products displays `No products yet`; an unknown ID (e.g., `/category/999999`) displays `Category not found`.
- **ADD Placeholder:** Pressing `ADD` shows an `Alert` naming the selected product.
- **Image URL / Network Limitations:** External third-party photo hosts (e.g., Unsplash or temporary `placehold.co` PNG URLs) may fail offline or rate-limit on certain networks; both `CategoryCard` and `ProductCard` handle `onError` with accessible in-card fallback views.

---

## Milestone Summary (A1–A10)

Detailed milestone breakdowns and checklists live in [submissions/README.md](submissions/README.md) (`submissions/assignment1` through `submissions/assignment10`).

- **A1–A2:** CampusStore themed Home header, location row, controlled search preview, and reusable `CategoryCard` grid.
- **A3–A5:** Root Stack + Tabs navigation, dynamic `src/app/category/[id].tsx`, typed `ProductCard`, two-column `FlatList`, and `ADD` placeholder alert.
- **A6–A8:** Relational PostgreSQL schema (`database/schema.sql`), campus seed data (`database/seed.sql`), SQL exercises (`database/queries.sql`), and read-only grants/RLS (`database/permissions.sql` + `database/postman-tests.md`).
- **A9–A10:** Live Supabase `utils/supabase.ts` client, normalized `Category` & `Product` types, concurrent `Promise.all` category/product fetching, distinct loading/error/empty/not-found states, and balanced odd-count grids with local mock arrays removed.
