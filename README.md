# Apple Club EPI — Vercel website

A responsive Next.js website inspired by the supplied Apple Club EPI screen recordings: dark premium look, green accent, mobile bottom navigation, appearance controls, activities, events, gallery, FAQ, join form and a small FAQ assistant.

## Run locally

1. Install Node.js 20 or newer.
2. Open this folder in VS Code / terminal.
3. Run `npm install`
4. Run `npm run dev`
5. Open http://localhost:3000

## Deploy on Vercel

1. Create a GitHub repository and upload the contents of this folder.
2. Sign in at https://vercel.com and choose **Add New → Project**.
3. Import the GitHub repository.
4. Framework: Next.js (detected automatically). Build command: `npm run build`.
5. Click **Deploy**. Vercel will provide your public URL.

## Important about the registration form

The Join Us form currently saves entries in the browser's local storage on the same device. It is a working front-end demo, not a central application system. For real club-wide registration storage, create a Supabase project, run `supabase/schema.sql` in its SQL Editor, add the values from `.env.example` as Vercel Environment Variables, then wire the form to Supabase. Do not publish an admin dashboard with public database read permissions. Set up authenticated admin roles and row-level security before collecting real student data.

## Club details to confirm

The email and campus location are prefilled as `apple.epiclub@gmail.com` and `EPI Sup, Sousse, Tunisia`. Replace these if the official contact details differ. Social links are placeholders and should be replaced with official club accounts.
