# Apple Club EPI — Website refresh

This is an update of the existing Apple Club EPI Next.js project. It keeps the original Next.js / React / TypeScript setup and adds a larger club showcase, original club photography, an events archive, a filtered photo gallery with lightbox, a member-name section, SwiftUI showcase, expanded FAQ and an improved registration form.

## Original club photographs

The site uses the authentic images published on the club's original reference website (`https://appleclub-nu.vercel.app/`) via their public image paths. The image references are centralized in `app/page.tsx` in the `photos` object. This avoids substituting stock or AI-generated people. If the original image host or paths change, update those URLs or copy the images into `public/images/` and point the constants to the local files.

## Run locally

1. Install Node.js 20 or newer.
2. Open this folder in VS Code / terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open http://localhost:3000.

## Deploy on Vercel

1. Replace the contents of the existing GitHub repository with this project folder (keep the repository root at the folder contents, not an extra nested directory).
2. Commit and push to the connected `main` branch.
3. Vercel should automatically start a deployment because the existing GitHub repository is connected.
4. Check the deployment build log and open the deployed site after it succeeds.

## Registration form / Supabase

The form uses Supabase if both environment variables are configured. Otherwise it clearly remains in local demo mode and stores submissions only in the visitor's browser.

1. Create or open the club's Supabase project.
2. Run `supabase/schema.sql` in the Supabase SQL Editor.
3. Add these environment variables in Vercel Project Settings → Environment Variables (and locally in `.env.local`):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Redeploy after adding the variables.

The included schema allows public INSERT only; it does not grant public SELECT access. Add a properly authenticated admin role before creating any registration-management dashboard. Never put a service-role key in browser code.

## Content accuracy

- The event archive includes activities named on the reference website. Dates marked as generic or club activity are intentionally not presented as confirmed upcoming dates.
- Member names are displayed without invented job titles or assigning an individual portrait to a person.
- Official social profile URLs remain placeholders and should be replaced with the club's actual accounts.
- The website is student-run and is not affiliated with Apple Inc.


## Member photography note
The member area uses authentic group/event photographs and lists the known member names separately. Individual headshots are not included in the supplied project or verified source assets; do not label a face as Nour, Yoser, or another member without receiving that person’s confirmed portrait. Add confirmed portraits to `public/images/members/` when supplied.
