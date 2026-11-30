# Pastel Music Supabase Auth setup

## 1. Install
Run `npm install @supabase/supabase-js` (or `npm install` after updating package.json).

## 2. Environment
Copy `.env.example` to `.env.local`, then fill in Supabase Project URL and Publishable Key. Never add a Supabase secret/service-role key to client-side environment variables.

## 3. Database migration
In Supabase Dashboard (project appdbt3) open SQL Editor and run `supabase/setup.sql`. This adds `email` and `auth_uid` to `public.tbluser`, makes legacy `password` nullable, and sets basic RLS policies.

## 4. Authentication settings
In Supabase Authentication settings, configure allowed redirect URLs for local development and your deployed Vercel URL. Confirm whether email confirmation is enabled. If enabled, new users need to confirm email before a session is created.

## 5. Existing account migration
The existing `pimnisa` row with a plaintext password is not automatically migrated to Supabase Auth. Create a corresponding Auth user via a secure admin workflow, then associate that user's UUID with the existing `tbluser` row and email. Do not keep or use plaintext passwords for production. Avoid exposing legacy password values.

## 6. Run
`npm run dev` then visit `/login`. Sign-up uses email/password Auth and adds a profile row to `tbluser`. The music page requires a Supabase Auth session and logout uses Supabase signOut.
