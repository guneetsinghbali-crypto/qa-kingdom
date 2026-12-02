# QA Kingdom

A free static QA quiz website.

## Run locally

1. Open this folder in VS Code.
2. Install the Live Server extension.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

## Publish using GitHub Pages

1. Create a public GitHub repository named `qa-kingdom`.
2. Upload all files and folders from this project.
3. Open repository Settings → Pages.
4. Select **Deploy from a branch**.
5. Select `main` and `/ (root)`.
6. Save and wait for the Pages URL.

## Optional shared leaderboard

This starter currently stores player progress in the visitor's browser.
To add a shared leaderboard:

1. Create a free Supabase project.
2. Open SQL Editor.
3. Run `supabase/schema.sql`.
4. Add the Supabase project URL and anon key to `config.js`.
5. Integrate Supabase queries in `app.js` to read and submit scores.

Never expose a Supabase service-role key in browser code.

## Important limitations

- The 2-minute lockout is browser-side and can be bypassed by clearing browser storage.
- Local leaderboard entries are device-specific until a shared backend is connected.
- Public score submissions need server-side validation and rate limiting if cheating matters.
- LinkedIn sharing opens the device share flow or copies text. It does not publish automatically.
- This version does not collect visitor IP addresses. If analytics or IP collection is added,
  provide a clear privacy notice and comply with applicable privacy requirements.
