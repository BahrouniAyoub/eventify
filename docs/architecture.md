# Eventify Architecture

Eventify uses Expo Router with route groups for unauthenticated and protected areas. Business logic lives in feature modules under `src/features`, and shared infrastructure lives under `src/lib`.

## Source Layout

- `src/app`: Expo Router routes and protected layouts.
- `src/features`: auth, profiles, events, bookings, comments, notifications.
- `src/components`: reusable UI, layout, cards, and avatar components.
- `src/lib`: Supabase client, query client, storage helpers, logger, errors.
- `src/theme`: NativeWind global CSS and design tokens.
- `supabase/migrations`: database schema, RLS, storage policies, and secure RPC functions.

## Security Model

- Client uses only the Supabase anon key.
- Sessions persist through Expo SecureStore.
- RLS is enabled for every application table.
- Event ownership, booking approval, capacity, duplicate bookings, and QR check-in are enforced in Postgres functions.
- Storage object paths start with `auth.uid()` so avatar and event image ownership can be checked by policy.

## Data Fetching

TanStack Query wraps reads and mutations with stable query keys in `src/lib/query/keys.ts`. Mutations invalidate affected query groups after writes.

## Future Extensions

The schema leaves room for chat, payments, analytics, follow graphs, recommendations, and admin tooling without changing the MVP module boundaries.
