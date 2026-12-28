# A5 Evidence Checklist

| Requirement | Implementation file | Verification method | Status |
| --- | --- | --- | --- |
| FlatList receives categoryProducts data | [category screen](/Users/shifa/React-Native-2028/src/app/category/[id].tsx) | Inspect FlatList `data` prop | Completed |
| FlatList includes renderItem and keyExtractor item.id | [category screen](/Users/shifa/React-Native-2028/src/app/category/[id].tsx) | Inspect renderItem/keyExtractor | Completed |
| `numColumns={2}` and `columnWrapperStyle` are configured | [category screen](/Users/shifa/React-Native-2028/src/app/category/[id].tsx) | Inspect FlatList props and row style | Completed |
| Header title and real product count | [category screen](/Users/shifa/React-Native-2028/src/app/category/[id].tsx) | Inspect ListHeaderComponent | Completed |
| Valid empty category explains that no products exist | [category screen](/Users/shifa/React-Native-2028/src/app/category/[id].tsx) | Inspect ListEmptyComponent and Art & Dorm data | Completed |
| Unknown category has a distinct not-found view | [category screen](/Users/shifa/React-Native-2028/src/app/category/[id].tsx) | Inspect not-found branch | Completed |
| ADD remains product-specific placeholder Alert | [category screen](/Users/shifa/React-Native-2028/src/app/category/[id].tsx) and [ProductCard.tsx](/Users/shifa/React-Native-2028/src/components/ProductCard.tsx) | Inspect and press ADD | Not verified |
| Back, tabs and Home features remain available | App route files | Tested tabs and browser Back | Completed |
| README documents navigation, tree, models and tests | [project README](/Users/shifa/React-Native-2028/README.md) | Inspect README sections | Completed |
| At least four populated route categories and eight products | [categories.ts](/Users/shifa/React-Native-2028/src/data/categories.ts) and [products.ts](/Users/shifa/React-Native-2028/src/data/products.ts) | Count arrays and relationships | Completed |
| Two cards remain readable on phone viewport | [category screen](/Users/shifa/React-Native-2028/src/app/category/[id].tsx) | Tested Expo web at 390px viewport | Completed |
| Final TypeScript and Expo validation | Package scripts | Ran TypeScript and Expo lint | Completed |
