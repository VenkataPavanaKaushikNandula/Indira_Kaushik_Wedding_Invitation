# Kaushik & Indira — Wedding Invitation

A self-contained wedding invitation website (English + తెలుగు).
Fonts and pictures are all included. The only outside service is the Google Sheet that collects RSVPs.

## What is in this folder

| Folder / file | What it is |
|---|---|
| `docs/` | **The finished website.** This is what GitHub Pages shows. |
| `src/` | The source: all text, names and dates are in `src/config/wedding.ts` |
| `public/` | Pictures, icon and WhatsApp preview image |
| `google-apps-script/Code.gs` | The RSVP sheet script (paste into Google Apps Script) |

## Put it on GitHub (one time)

1. On github.com create a **public** repository named `wedding`.
2. **Add file → Upload files** → drag in the **`docs`** folder → **Commit changes**.
   Then **Add file → Upload files** again → drag in everything else **except `node_modules`** → **Commit changes**.
   (GitHub takes at most 100 files per upload, so it goes in two parts.)
3. **Settings → Pages** → Source: **Deploy from a branch** → Branch: **main**, Folder: **/docs** → **Save**.
4. After about a minute the invitation is live at
   **https://venkatapavanakaushiknandula.github.io/wedding/** — send this link to your guests.

If you use a different repository name, change `site.url` in `src/config/wedding.ts` to match (it is only used for the WhatsApp preview picture).

## Change something later

1. Edit `src/config/wedding.ts` (or any file in `src/`).
2. In Terminal, in this folder: `npm run build` — this refreshes `docs/`.
3. Upload the `docs/` folder to GitHub again (plus any other files you changed).

To preview on your computer: `npm run dev`, then open http://localhost:5173.

## RSVP sheet (both events, guests can change their answer)

1. Open the Google Sheet → **Extensions → Apps Script**. Delete everything in `Code.gs`, paste the whole of `google-apps-script/Code.gs`, **Save**.
2. In the toolbar pick **setup** → **Run** → allow access. This makes a clean **RSVP Responses** tab (any older one is kept and renamed "Old responses …") and a **Dashboard** tab.
3. **Deploy → Manage deployments → ✏️ → Version: New version → Deploy.** (Keeps the same link, so the website needs no change.)
4. Open the `/exec` link in a browser. It must show `"version":2`. Then send a test RSVP from the website and check the sheet.

Each guest gets one row with: ceremony answer + guests, reception answer + guests, names, dietary needs, message, and how many times they changed it.
A guest's row is updated (not duplicated) when they answer again from the same phone/browser, or with the same phone number and first name from any device.
