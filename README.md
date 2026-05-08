# Eventify

Eventify is a production-minded Expo MVP for mobile-first event discovery, booking, creator management, and secure QR ticket check-in.

## Stack

- Expo Router, React Native, TypeScript strict
- Supabase Auth, Postgres, Storage, RLS, RPC functions
- TanStack Query
- Zod and React Hook Form
- NativeWind design system
- Expo Image Picker, Expo Location-ready setup, Expo Camera QR scanning
- SecureStore-backed auth persistence

## Run Locally

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env` and set `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY`
3. Apply the SQL in `supabase/migrations/202605080001_initial_eventify_schema.sql` to your Supabase project
4. Start the app: `npx expo start`

## Supabase Setup

1. Create a Supabase project.
2. Run the initial migration in the SQL editor or through Supabase CLI.
3. Confirm buckets `avatars` and `event-images` exist with public read enabled.
4. Use only the anon key in `.env`; never add a service-role key to the mobile app.
5. Enable email/password auth in Supabase Auth settings.

## MVP Features

- Email/password signup, login, logout, protected routes, auth loading state, SecureStore session persistence
- Profile creation through auth trigger, profile editing, avatar upload, role selection
- Event create, publish/unpublish, delete, list, search, detail, image upload
- Secure booking creation, duplicate prevention, capacity guard, creator accept/reject, QR ticket, QR check-in
- Likes, saves, comments, and booking notifications
- Modern dark premium UI with rounded cards, gradients, empty/loading/error states, and reusable primitives

## Database Summary

Tables: `profiles`, `creator_profiles`, `events`, `event_likes`, `event_saves`, `comments`, `bookings`, `notifications`.

Secure functions: `create_booking_secure`, `update_booking_status_secure`, `check_in_booking_secure`, `generate_booking_code`, `handle_new_user_profile`.

## Quality Commands

- `npm run typecheck`
- `npm run lint`
- `npm test`

## Next Steps

- Add richer date/time pickers and full edit event form reuse.
- Add push notifications.
- Add payment provider once booking rules are validated.
- Generate Supabase types from the deployed project for exact join typing.
