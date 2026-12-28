# A5 - Complete CampusStore Browsing Experience

## Objective

Finish the category catalogue as a responsive two-column FlatList with complete loading-free empty and invalid states.

## Concepts covered

FlatList, data, renderItem, keyExtractor, numColumns, columnWrapperStyle, ListHeaderComponent, ListEmptyComponent and SafeAreaView.

## Features implemented

- Two-column product FlatList.
- Stable product/grid keys.
- Header category title and product count.
- Distinct invalid-category view.
- Valid empty-category view.
- Preserved tabs, Home search and category navigation.

## Important source files

- [Category screen](/Users/shifa/React-Native-2028/src/app/category/[id].tsx)
- [ProductCard](/Users/shifa/React-Native-2028/src/components/ProductCard.tsx)
- [Home screen](/Users/shifa/React-Native-2028/src/app/(tabs)/index.tsx)
- [Project README](/Users/shifa/React-Native-2028/README.md)

## Implementation explanation

The category screen filters `products` into `categoryProducts`, then passes that array to FlatList with two columns. The header shows category name and count. The category branch uses ListEmptyComponent. Unknown IDs use a separate not-found branch.

## Implementation verification

FlatList receives the exact `categoryProducts` array and uses `item.id` as the key. Runtime screenshots and runtime navigation remain pending.

## Run and demonstrate

Run Expo, open populated categories, open `/category/art-dorm`, open `/category/999`, and press Back.

## Acceptance criteria

- At least four categories route correctly.
- At least eight products exist.
- Populated grids show two readable cards per row.
- Empty and invalid states are distinct.
- ADD remains a placeholder Alert.

## Screenshot references

- [Two-column FlatList](screenshots/flatlist-grid-final.png)
- [Valid empty category](screenshots/empty-category-final.png)
- [Invalid category](../assignment-3/screenshots/invalid-category-final.png)
