# A3 - Category Navigation

## Objective

Navigate from category cards to one dynamic category detail screen and handle invalid IDs.

## Concepts covered

Expo Router Stack, native tabs, useRouter, push, dynamic routes, useLocalSearchParams, find and optional chaining.

## Features implemented

- Root Stack with tab navigator.
- Home and Explore tabs.
- Dynamic `category/[id].tsx` route.
- Typed route ID lookup.
- Category title and not-found state.
- Back navigation through Expo Router.

## Important source files

- [Root layout](/Users/shifa/React-Native-2028/src/app/_layout.tsx)
- [Tab layout](/Users/shifa/React-Native-2028/src/app/(tabs)/_layout.tsx)
- [Home navigation](/Users/shifa/React-Native-2028/src/app/(tabs)/index.tsx)
- [Dynamic category screen](/Users/shifa/React-Native-2028/src/app/category/[id].tsx)

## Implementation explanation

`handleCategoryPress` calls `router.push` with `/category/[id]` and the selected category ID. The detail screen reads a typed route parameter and finds the matching category. `category?.name ?? 'Category'` supplies a safe Stack title.

## Run and demonstrate

Press a category card, open `/category/999`, and use the platform Back action or header back control. Tabs remain available on tab screens.

## Acceptance criteria

- Every category ID opens the correct category.
- Root Stack and tabs coexist correctly.
- Unknown IDs show Category not found.
- Back navigation returns to the prior tab/home.

## Screenshot references

- [Valid category and Back test](screenshots/back-to-home.png)
- [Explore tab](screenshots/explore-tab-final.png)
- [Invalid category](screenshots/invalid-category-final.png)
