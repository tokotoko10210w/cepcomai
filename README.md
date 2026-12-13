# CEPCOM

CEPCOM is a bilingual (Georgian/English) youth-opportunities platform starter.

## Included in this starter
- Responsive CEPCOM landing page with pink CEP / blue COM branding.
- Six sections: Projects, Open Days, Exchange Programs, Competitions & More, Leaving Today, Other.
- Search across opportunity title, organization, description, location and tags.
- Leaving Today filter calculated from the current local date.
- Portfolio/profile UI starter and CV/AI integration entry points.
- Supabase SQL schema for profiles, opportunities and private portfolio records.
- Supabase Edge Function placeholder for server-side AI tasks.

## Run locally
1. Install Node.js (LTS).
2. Extract this project.
3. In the project folder run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite.

## Publish on GitHub Pages
1. Create or open your repository.
2. Upload the project files and folders (not the ZIP file itself).
3. In GitHub, open **Settings → Pages**.
4. Choose **GitHub Actions** as the build/deployment source.
5. Add a workflow for Vite, or use the included GitHub Actions workflow if you add one.
6. For the first preview, the frontend can run without Supabase; the sample opportunities are demo data.

## Connect Supabase (required for real accounts and saved portfolios)
1. Create a Supabase project.
2. Run `supabase/migrations/001_initial_schema.sql` in the Supabase SQL Editor.
3. Copy `.env.example` to `.env.local` and fill in the Supabase URL and anon key.
4. Implement the Supabase client and auth flow before collecting real user data.
5. Create a **private** Storage bucket named `portfolio-files`. Add policies so each signed-in user can access only their own folder.
6. Configure email confirmation and appropriate privacy settings.

## Enable AI safely
The Edge Function is a scaffold, not a live AI integration. Deploy it to Supabase and set the AI provider secret using Supabase Function Secrets. Do not put secret keys in frontend code or GitHub commits. Before enabling personal portfolio/CV features, verify the user's JWT, enforce authorization, limit file sizes and types, and provide deletion/export controls.

AI opportunity discovery needs approved public sources or feeds. For each listing, store its source URL and last-checked time, validate the deadline, and send uncertain records to a review queue. Never let the AI invent deadlines or publish unverified opportunities. A scheduled server-side job should archive expired records using the source's timezone/deadline rules.

## Important status
This is a working frontend starter with sample data and integration scaffolding. It is **not yet a production-ready service**: authentication, persistent file uploads, AI provider calls, automated source crawling, deadline scheduler, admin review and PDF CV export still need to be connected and tested. The demo cards use example.com links and must be replaced with verified listings before launch.
