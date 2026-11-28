# Hetansh & Shrishti — wedding guest app

Save-the-date, RSVP and guest app for 28–29 May 2027, Mumbai.

- **Edit content:** `src/config.ts` (events, story captions, FAQ, quiz, phase unlock dates)
- **Run locally:** `npm install` then `npm run dev`
- **Preview locked phases:** add `?preview` before the `#`, e.g. `http://localhost:5173/?preview#/home`
- **Deploy:** push to `main` — GitHub Actions builds and publishes to GitHub Pages
- **Backend:** Supabase (RSVPs, invites, Pureblood results). Guests only reach the database through RPC functions; tables are locked by row-level security.
- **Plan & decisions:** see `WEDDING_APP_PLAN.md` in the parent Wedding folder (folder guide: `README.md`).
