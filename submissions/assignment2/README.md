# Assignment 2 — Interactive Home + Data-Driven Categories

## Summary
Upgraded Home with controlled search state (`useState`), conditional search preview and clear button, and a reusable `CategoryCard` grid using `map` and `flexWrap`.

## Key Files
- [Home Screen](../../src/app/(tabs)/index.tsx)
- [Category Card](../../src/components/CategoryCard.tsx)
- [Category Type](../../src/types/category.ts)

## Implemented Requirements
- Controlled `TextInput` (`searchQuery` / `setSearchQuery`) with conditional `✕` clear button (`searchQuery.length > 0`).
- Conditional `"Searching for: ..."` preview when `searchQuery.trim().length > 0` (without filtering category cards).
- Reusable `CategoryCard` accepting `category: Category` and `onPress: (category: Category) => void` with accessible `Pressable` and image fallback.
- Responsive 3-column grid using `flexWrap: 'wrap'` and stable `category.id` keys.

*(Note: Category tap `Alert` from A2 was upgraded in A3 to `router.push` navigation.)*

## Submission Checklist
- [x] Controlled search & `CategoryCard` implemented
- [ ] Add 2 screenshots (active search preview & category grid)
- [ ] Attach 30–60s demo recording link
