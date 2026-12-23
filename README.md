# Personal Inventory V4.0 — foundation candidate

GitHub Pages hosts only static frontend assets. Supabase remains the authoritative data store. No SQL migration is required.

## Local setup
Install Node 22. Copy `.env.example` to `.env.local` and replace both placeholders with your Supabase project URL and publishable (or legacy anon) key. Never use a service role or secret key. Run `npm install`, `npm run build`, then `npm run dev`. Open the local URL printed by Vite.

## GitHub Pages
1. Create a GitHub repository, extract this ZIP and commit the contents (including hidden `.github` directory and `.gitignore`) to main. Do not commit `.env.local`.
2. Under Settings > Secrets and variables > Actions > Variables, create `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` with your own values. These are public browser configuration, not secrets.
3. Under Settings > Pages choose GitHub Actions as the source. Run Deploy inventory frontend from Actions if necessary. Open the deployment URL when successful.
4. In Supabase Auth URL Configuration, set Site URL to your deployed Pages URL and allow that exact URL for redirects. Existing email/password accounts are used; this release does not implement signup, password recovery or OAuth.

## Acceptance checklist
- Build succeeds, deployment loads on desktop and mobile; refresh a hash route.
- With missing config, show setup message. Invalid credentials show error. Existing user can sign in, refresh and sign out.
- Each collaborator sees only authorized inventories. Select an inventory, open More > Storage locations and verify expected codes (137 for Shared Workshop). Verify another account without membership cannot read those records.
- Sign out and verify no private records remain visible. Confirm no privileged key in bundle or repo.
- Check keyboard focus and mobile navigation.

## Scope and limitations
Working code: email/password login, session restoration, sign-out, inventory selector, read-only location list, responsive navigation. Future workflow routes explicitly show planned versions. No stock mutations, live maps, activity counts, or catalog search yet. Location list limited to 1000 rows. Manifest provided; no service worker or guaranteed installation yet. No offline data caching. CSS tokens provisional; plain CSS used rather than Tailwind. Types cover only selected fields, not generated full schema. No lockfile: install dependencies and commit generated lockfile after successful build, then switch workflow to npm ci. Build and live integration not verified in authoring environment because dependencies unavailable. Existing approved map assets remain in Supabase; not duplicated here. Do not consider production-ready.
