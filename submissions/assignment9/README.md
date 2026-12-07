# Assignment 9 — Connect Expo and Load Live Categories

## Summary
Connected CampusStore to Supabase using `@supabase/supabase-js`, environment configuration placeholders, normalized `Category` types, and live Home screen category loading with cleanup and explicit UI states.

## Key Files
- [utils/supabase.ts](../../utils/supabase.ts)
- [.env.example](../../.env.example)
- [src/types/category.ts](../../src/types/category.ts)
- [src/app/(tabs)/index.tsx](../../src/app/(tabs)/index.tsx)
- [src/components/CategoryCard.tsx](../../src/components/CategoryCard.tsx)

## Implemented Requirements
- Nullable `supabase` client constructed from `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY` (publishable key only).
- `.env.example` provides blank placeholders; `.env` is ignored in `.gitignore`.
- Missing configuration displays `'Supabase is not configured. Check your .env file.'` instead of crashing or silently falling back to mock arrays.
- `useEffect` fetches `id,name,image` from `category` once per mount with `active` cleanup flag and normalizes `id` to `string`.
- Distinct loading, error, empty, and loaded grid states while preserving search preview, clear button, tabs, and navigation.

## Submission Checklist
- [x] Supabase SDK client and live Home categories implemented
- [ ] Add `.env` locally and capture 2 screenshots (live categories & updated DB category)
- [ ] Attach 30–60s demo recording link
