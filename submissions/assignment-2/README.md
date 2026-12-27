# A2 - Interactive Home and Data-Driven Categories

## Objective

Make the Home search responsive and display reusable campus category cards from local typed data.

## Concepts covered

useState, controlled TextInput, conditional rendering, Pressable, Image, type aliases, typed arrays, callback props and map.

## Features implemented

- Controlled search input and clear button.
- Conditional `Searching for: ...` preview.
- Typed Category model and local category array.
- Reusable accessible CategoryCard.
- Stable-ID 3-column category grid.

## Important source files

- [Home screen](/Users/shifa/React-Native-2028/src/app/(tabs)/index.tsx)
- [CategoryCard](/Users/shifa/React-Native-2028/src/components/CategoryCard.tsx)
- [Category data](/Users/shifa/React-Native-2028/src/data/categories.ts)
- [Category type](/Users/shifa/React-Native-2028/src/types/category.ts)

## Implementation explanation

`searchQuery` is stored with useState and bound through `value` and `onChangeText`. The clear button and preview use conditional rendering. CategoryCard receives a typed category and callback prop. Home maps the category array and uses each stable ID as a React key.

The final app replaces the A2 category alert with A3 navigation, as required by the progression.

## Run and demonstrate

Enter text in the search field, clear it, browse the category grid and press a category to confirm A3 navigation.

## Acceptance criteria

- Input, clear button and preview behave correctly.
- Cards come from the category array.
- Images and category names render.
- The card callback receives the selected category.
- A1 layout remains intact.

## Screenshot references

No genuine screenshots have been captured. Suggested pending files: `controlled-search.png`, `search-preview.png`, `category-grid.png` and `category-navigation.png`.
