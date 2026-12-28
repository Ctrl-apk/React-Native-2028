# A3 Evidence Checklist

| Requirement | Implementation file | Verification method | Status |
| --- | --- | --- | --- |
| Root layout uses Expo Router Stack | [_layout.tsx](/Users/shifa/React-Native-2028/src/app/_layout.tsx) | Inspect Stack declaration | Completed |
| Tabs layout preserves Home/Explore | [(tabs)/_layout.tsx](/Users/shifa/React-Native-2028/src/app/(tabs)/_layout.tsx) | Inspect tab layout and native tab component | Completed |
| Dynamic `[id].tsx` route exists | [category screen](/Users/shifa/React-Native-2028/src/app/category/[id].tsx) | Inspect route file and useLocalSearchParams | Completed |
| Home pushes pathname and ID params | [index.tsx](/Users/shifa/React-Native-2028/src/app/(tabs)/index.tsx) | Inspect `router.push` call | Completed |
| Detail route uses typed params and `find` | [category screen](/Users/shifa/React-Native-2028/src/app/category/[id].tsx) | Inspect typed id and categories.find | Completed |
| Stack title uses optional chaining/nullish fallback | [category screen](/Users/shifa/React-Native-2028/src/app/category/[id].tsx) | Inspect Stack.Screen title | Completed |
| Invalid ID shows Category not found | [category screen](/Users/shifa/React-Native-2028/src/app/category/[id].tsx) | Inspect not-found branch | Completed |
| Back navigation works | Expo Router and route stack | Opened Stationery and used browser Back | Completed |
| Tab/detail navigation runtime | Multiple app routes | Tested Home, Explore and category routes | Completed |
