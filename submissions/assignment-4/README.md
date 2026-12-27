# A4 - Product Data and Reusable Cards

## Objective

Display category-specific local product inventory through a reusable typed ProductCard.

## Concepts covered

Typed product objects, category relationships, filter, Image, Pressable, component props and product-specific Alert.

## Features implemented

- Typed Product model.
- At least eight local campus products.
- Five categories with at least two products in each populated category.
- Reusable ProductCard.
- Numeric prices rendered with ₹.
- Product-specific ADD placeholder Alert.
- Unknown category handling.

## Important source files

- [Product type](/Users/shifa/React-Native-2028/src/types/product.ts)
- [Product data](/Users/shifa/React-Native-2028/src/data/products.ts)
- [ProductCard](/Users/shifa/React-Native-2028/src/components/ProductCard.tsx)
- [Category screen](/Users/shifa/React-Native-2028/src/app/category/[id].tsx)

## Implementation explanation

Each product stores `categoryId`, which matches a category ID. The category screen uses `filter` to obtain matching products. ProductCard owns only presentational product data and an ADD Alert; it does not maintain a real cart.

## Implementation verification

ProductCard accepts `product: Product` and `onAdd: (product: Product) => void`. The category screen supplies the product-specific placeholder callback.

## Run and demonstrate

Open a populated category and press ADD. The Alert title and message should identify the selected product.

## Acceptance criteria

- Category shows only matching inventory.
- ADD identifies the correct product.
- Display is reusable rather than duplicated JSX.
- Unknown categories remain safe.

## Screenshot references

No genuine screenshots have been captured. Pending examples: product cards and product-specific ADD Alert.
