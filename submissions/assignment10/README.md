# Assignment 10 — Complete the Live Product Catalogue

## Summary
Completed full Supabase migration for CampusStore with server-filtered product fetching, `Promise.all` concurrency, normalized `Product` types, balanced two-column odd-count grids, and removal of all local catalogue arrays.

## Key Files
- [src/types/product.ts](../../src/types/product.ts)
- [src/app/category/[id].tsx](../../src/app/category/[id].tsx)
- [src/components/ProductCard.tsx](../../src/components/ProductCard.tsx)
- [README.md](../../README.md)

## Implemented Requirements
- `Product` uses `category_id: string` and numeric `price: number`.
- `CategoryScreen` reads route `id`, runs `Promise.all` for `category` (`maybeSingle()`) and `products` (`eq('category_id', targetId)`), re-fetches when `id` changes, and guards stale responses with `active`.
- Distinct UI states: loading, request error, `"Category not found"`, valid empty category (`ListEmptyComponent`), and populated two-column `FlatList`.
- Odd non-zero product counts append a UI-only `{ key: 'empty-column', product: null }` spacer so the final card keeps equal width while the header count reflects real `categoryProducts.length`.
- `ADD` remains a product-specific placeholder `Alert`; no local mock catalogue files remain.
- Verified with `npx tsc --noEmit` and `npx expo lint`.

## Submission Checklist
- [x] Live category products, balanced grid, and README completed
- [x] `npx tsc --noEmit` and `npx expo lint` pass with 0 errors
- [ ] Capture 2 screenshots (odd-count product grid & empty/not-found state)
- [ ] Attach 30–60s demo recording link
