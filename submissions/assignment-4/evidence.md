# A4 Evidence Checklist

| Requirement | Implementation file | Verification method | Status |
| --- | --- | --- | --- |
| Product type has id/categoryId/name/price/quantity/image | [product.ts](/Users/shifa/React-Native-2028/src/types/product.ts) | Inspect type alias | Completed |
| At least eight distinct campus products | [products.ts](/Users/shifa/React-Native-2028/src/data/products.ts) | Count array entries | Completed |
| At least two products in at least four categories | [products.ts](/Users/shifa/React-Native-2028/src/data/products.ts) | Count entries by categoryId | Completed |
| Every categoryId refers to a real category | [products.ts](/Users/shifa/React-Native-2028/src/data/products.ts) and [categories.ts](/Users/shifa/React-Native-2028/src/data/categories.ts) | Compare IDs manually | Completed |
| ProductCard accepts product and typed onAdd callback | [ProductCard.tsx](/Users/shifa/React-Native-2028/src/components/ProductCard.tsx) | Inspect component props | Completed |
| Card displays name, image, quantity and ₹ price | [ProductCard.tsx](/Users/shifa/React-Native-2028/src/components/ProductCard.tsx) | Inspect rendered elements | Completed |
| Category uses filter and renders matching cards | [category screen](/Users/shifa/React-Native-2028/src/app/category/[id].tsx) | Inspect filter and renderItem/cards | Completed |
| ADD is product-specific placeholder Alert | [category screen](/Users/shifa/React-Native-2028/src/app/category/[id].tsx) and [ProductCard.tsx](/Users/shifa/React-Native-2028/src/components/ProductCard.tsx) | Inspect callback and Alert text; runtime press still pending | Not verified |
| No real cart state or storage | Source tree and ProductCard | Search source for cart/state/storage APIs | Completed |
| Unknown category remains handled | [category screen](/Users/shifa/React-Native-2028/src/app/category/[id].tsx) | Inspect category branch | Completed |
| Runtime category filtering | Running app | Opened Stationery and verified two matching products | Completed |
| Native ADD Alert display | Running app | Source verified; native device screenshot remains pending | Not verified |
