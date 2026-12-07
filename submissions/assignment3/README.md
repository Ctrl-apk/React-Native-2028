# Assignment 3 — Category Navigation

## Summary
Replaced the A2 alert with Expo Router navigation: root `Stack`, `(tabs)` navigator preserving Home and Explore, and a single dynamic route `src/app/category/[id].tsx`.

## Key Files
- [Root Layout](../../src/app/_layout.tsx)
- [Tabs Layout](../../src/app/(tabs)/_layout.tsx)
- [Home Screen](../../src/app/(tabs)/index.tsx)
- [Explore Screen](../../src/app/(tabs)/explore.tsx)
- [Dynamic Category Screen](../../src/app/category/[id].tsx)

## Implemented Requirements
- Root `Stack` with `(tabs)` (`headerShown: false`) and dynamic `category/[id]` route.
- Home calls `router.push({ pathname: '/category/[id]', params: { id: category.id } })`.
- Category screen reads `id` via `useLocalSearchParams<{ id: string }>()`, sets `<Stack.Screen options={{ title: category?.name ?? 'Category' }} />`, and renders a distinct `"Category not found"` view for unknown IDs.
- Explore tab updated to CampusStore Campus Guide.

## Submission Checklist
- [x] Root Stack + Tabs + dynamic route implemented
- [ ] Add 2 screenshots (category detail header & invalid ID fallback)
- [ ] Attach 30–60s demo recording link
