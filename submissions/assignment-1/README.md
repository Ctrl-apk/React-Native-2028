# A1 - Foundation: CampusStore Home

## Objective

Create the initial CampusStore home screen for a campus essentials marketplace.

## Concepts covered

Expo, React Native primitives, SafeAreaView, StyleSheet, Flexbox, ScrollView and TextInput.

## Features implemented

- CampusStore header and delivery/tagline text.
- Campus location text in a horizontal row.
- Search TextInput area.
- Scrollable category section.
- Organized styles for the home layout.

## Important source files

- [Home screen](/Users/shifa/React-Native-2028/src/app/(tabs)/index.tsx)
- [Root layout](/Users/shifa/React-Native-2028/src/app/_layout.tsx)
- [Tab layout](/Users/shifa/React-Native-2028/src/app/(tabs)/_layout.tsx)

## Implementation explanation

The home screen uses SafeAreaView, View and Text primitives. Flexbox places the brand and supporting text in a horizontal row. ScrollView contains the category section. The search input is initially controlled in the existing implementation and Text appears for every visible text label.

## Run and demonstrate

```bash
npx expo start
```

Open the Home tab on a phone, emulator or web preview. Verify that the brand, tagline, location, search and category heading remain readable.

## Acceptance criteria

- Home opens without crashing.
- Header, search area and Shop by Category heading are visible.
- Layout remains readable on a small viewport.
- Text is represented through Text components and styles are organized.

## Screenshot references

No genuine screenshots have been captured. Place redacted running-app screenshots in `screenshots/` with names such as `home.png`, `header-search.png` and `category-section.png`.
