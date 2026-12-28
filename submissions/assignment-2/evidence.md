# A2 Evidence Checklist

| Requirement | Implementation file | Verification method | Status |
| --- | --- | --- | --- |
| `searchQuery/useState` controls TextInput with value/onChangeText | [index.tsx](/Users/shifa/React-Native-2028/src/app/(tabs)/index.tsx) | Inspect state binding and event handler | Completed |
| Clear button appears only for nonempty input | [index.tsx](/Users/shifa/React-Native-2028/src/app/(tabs)/index.tsx) | Inspect `searchQuery.length > 0` condition | Completed |
| Trimmed preview says `Searching for: ...` | [index.tsx](/Users/shifa/React-Native-2028/src/app/(tabs)/index.tsx) | Inspect trim condition and preview Text | Completed |
| Category type exports id/name/image | [category.ts](/Users/shifa/React-Native-2028/src/types/category.ts) | Inspect type alias | Completed |
| At least four original campus categories | [categories.ts](/Users/shifa/React-Native-2028/src/data/categories.ts) | Count and inspect local array | Completed |
| CategoryCard receives Category and callback | [CategoryCard.tsx](/Users/shifa/React-Native-2028/src/components/CategoryCard.tsx) | Inspect props and Pressable callback | Completed |
| Card renders image and name accessibly | [CategoryCard.tsx](/Users/shifa/React-Native-2028/src/components/CategoryCard.tsx) | Inspect Image, Text and accessibilityRole | Completed |
| Home maps categories into a responsive wrapped grid | [index.tsx](/Users/shifa/React-Native-2028/src/app/(tabs)/index.tsx) | Inspect `categories.map`, stable key and wrapper width | Completed |
| A2 category Alert is superseded by A3 navigation | [index.tsx](/Users/shifa/React-Native-2028/src/app/(tabs)/index.tsx) | Compare current final implementation to progression | Not applicable |
| Controlled search runtime behavior | [index.tsx](/Users/shifa/React-Native-2028/src/app/(tabs)/index.tsx) | Ran Expo web and entered `notebook` | Completed |
| Category grid runtime behavior | [index.tsx](/Users/shifa/React-Native-2028/src/app/(tabs)/index.tsx) | Ran Expo web and viewed all six categories | Completed |
