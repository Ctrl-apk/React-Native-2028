# Assignment 4 — Product Data and Reusable Cards

## Summary
Added typed `Product` modeling and a reusable `ProductCard` component displaying product image, name (max 2 lines), pack quantity, `₹` price, and an `ADD` placeholder alert button.

## Key Files
- [Product Type](../../src/types/product.ts)
- [Product Card](../../src/components/ProductCard.tsx)
- [Dynamic Category Screen](../../src/app/category/[id].tsx)

## Implemented Requirements
- Typed `Product` (`id`, `name`, `image`, `category_id`, `quantity`, `price`).
- `ProductCard` receives `product: Product` and `onAdd: (product: Product) => void`.
- Displays product image (with `onError` fallback), `numberOfLines={2}` title, quantity label, numeric price rendered as `₹{product.price}`, and `ADD` `Pressable`.
- Pressing `ADD` triggers a product-specific placeholder `Alert` (`Cart functionality for <product.name> is coming next!`) with no cart state or storage.

## Submission Checklist
- [x] Reusable `ProductCard` and `ADD` placeholder implemented
- [ ] Add 2 screenshots (category products & `ADD` alert)
- [ ] Attach 30–60s demo recording link
