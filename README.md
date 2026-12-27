# CampusStore

CampusStore is a campus essentials browsing app built with Expo and React Native for the five progressive A1-A5 assignments.

It is intentionally limited to the browsing interface. It does not include a backend, authentication, persistent storage, cart state, checkout or payment processing.

## Setup

Requirements:

- Node.js and npm
- Expo CLI provided locally by the project
- An Android emulator, iOS simulator or Expo Go device

Run:

```bash
npm install
npx expo start
```

## Folder structure

```text
src/
  app/
    _layout.tsx
    (tabs)/
      _layout.tsx
      index.tsx
      explore.tsx
    category/
      [id].tsx
  components/
    CategoryCard.tsx
    ProductCard.tsx
  data/
    categories.ts
    products.ts
  types/
    category.ts
    product.ts
assets/
  images/
```

## Navigation

- Home and Explore are root tabs.
- Home renders category cards from `src/data/categories.ts`.
- Pressing a card pushes `/category/[id]` with that category's stable string ID.
- `[id].tsx` uses `find` for the category and `filter` for matching products.
- Back navigation returns to the Home tab.
- Unknown IDs show `Category not found`; a valid category with no products shows an empty-catalogue message.

## TypeScript models

```ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

export type Product = {
  id: string;
  name: string;
  image: string;
  categoryId: string;
  quantity: string;
  price: number;
};
```

## Test scenarios

| Scenario | Expected result |
| --- | --- |
| Launch app | CampusStore header, search, categories and tabs render |
| Enter text in search | Preview says `Searching for: ...`; clear button appears |
| Clear search | Search preview and clear button disappear |
| Press a category | Correct dynamic category screen opens |
| Open `/category/999` | `Category not found` is shown |
| Open `Art & Dorm` | Valid empty-category message is shown |
| Open a populated category | Only matching products appear in two columns |
| Odd product count | Cards remain even-width with a layout-only empty cell |
| Press ADD | Alert identifies the product and says the cart is coming soon |
| Press Back | Previous tab or Home screen is restored |

## Screenshots

Place final redacted screenshots for A1-A5 in this section or in a submission attachment. A screenshot should show:

1. Home and search preview
2. Two-column category products
3. Valid empty category
4. Unknown category
5. Product-specific ADD placeholder

## Assignment milestones

- `assignment-1`: static CampusStore home shell
- `assignment-2`: controlled search and reusable category grid
- `assignment-3`: Expo Router tabs and dynamic category route
- `assignment-4`: typed local products and reusable product cards
- `assignment-5`: two-column FlatList, header, empty state and final polish
