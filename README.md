# Grace & Valor Senior Care — Website

Compassionate non-medical senior care in Rowlett, TX. Built as a **Next.js
(Pages Router)** application that serves both the marketing site and the form
API from a single Node process — so it runs on a self-hosted Node server
(Hostinger VPS / Node app hosting) as well as on Vercel.

- **Phone:** (469) 996-5917
- **Address:** 4830 Gordon Smith Dr, Rowlett, TX 75088
- **Payment accepted:** Private pay, Medicaid, VA benefits, long-term care insurance

## Tech stack

- Next.js 14 (Pages Router) + React 18
- File-based routing with static generation (SSG) for every page
- `next/head` for per-page SEO (title, canonical, Open Graph, Twitter, JSON-LD)
- Next API routes (`pages/api/*`) → Brevo (forms/email)

## Local development

```bash
npm install
cp .env.example .env.local   # then fill in your Brevo credentials
npm run dev                  # http://localhost:3000 — pages + API routes
```

```bash
npm run build                # production build (.next)
npm run start                # run the production server (respects $PORT)
```

Next automatically loads `.env.local` / `.env` into `process.env` on the server,
so the API routes pick up the Brevo credentials in both dev and production.

## Project structure

```
pages/                     # Next.js routes (file-based)
  _app.jsx                 # Global CSS + site layout wrapper
  _document.jsx            # <head>: favicons, theme color, Google Fonts
  index.jsx, about.jsx …   # Static routes (re-export the src/pages components)
  services/[slug].jsx      # Dynamic service pages (getStaticPaths/Props)
  blog/[slug].jsx          # Dynamic blog posts (getStaticPaths/Props)
  404.jsx                  # Not-found page
  api/                     # Server-side form handlers (never reach the client)
    contact.js             # Contact form handler
    consultation.js        # Consultation request handler
    career.js              # Career application handler (optional résumé upload)
lib/                       # Server-only helpers used by the API routes
  brevo.js                 # Brevo email + contact-list integration
  validate.js              # Server-side validation + sanitization
  http.js                  # Request parsing, method guard, honeypot, JSON responses
public/
  images/                  # All site imagery, served at /images
  favicon*, apple-touch-icon.png, og-image.png, robots.txt, sitemap.xml
src/
  components/              # layout, ui, form, seo components
  data/                    # business info, services, blog posts, navigation, content
  hooks/                   # useForm, useScrollReveal
  layouts/                 # RootLayout (navbar, footer, reveal-on-scroll)
  pages/                   # Page component implementations (imported by pages/*)
  styles/global.css        # Design system
  utils/                   # validation, structuredData, format, submitForm
```

## Environment variables

Server-side only — these are read by the API routes and are never exposed to the browser.

| Variable | Description |
| --- | --- |
| `BREVO_API_KEY` | Brevo API key (secret) |
| `BREVO_SENDER_EMAIL` | Verified Brevo sender address |
| `BREVO_SENDER_NAME` | Sender display name |
| `BREVO_RECIPIENT_EMAIL` | Business inbox that receives submissions |
| `BREVO_LIST_ID` | (optional) numeric Brevo list to upsert contacts into |

Set these as real environment variables on the host (or in a `.env` file on the
server, which is git-ignored). **Never commit real values** — `.env.example`
ships placeholders only.

## Forms & Brevo

Browser → `/api/*` (Next API route) → Brevo. The API key stays server-side.
Every endpoint performs independent server-side validation (email, phone, required
fields, consultation date not in the past), input sanitization, method validation,
and honeypot anti-spam. Errors return clean JSON and never leak internal details.

## Deployment — Hostinger (Node / VPS)

Requires a plan that runs a persistent Node process (VPS, or a plan with Node.js
application hosting). Static-only shared hosting will **not** run the form API.

1. Install dependencies and build:
   ```bash
   npm ci
   npm run build
   ```
2. Set the environment variables above (Hostinger hPanel → Node.js app → Environment,
   or a `.env` file in the project root on the server).
3. Start the server with the app's entry/start command:
   ```bash
   npm run start        # serves on $PORT (Hostinger provides it)
   ```
   For a long-running process, use the panel's Node app runner or a process manager
   (e.g. PM2: `pm2 start npm --name grace -- run start`).

Node 18.18+ is required (see `engines` in `package.json`).

## Deployment — Vercel (alternative)

Push to Git and import the repo; Vercel auto-detects **Next.js**, builds, and serves
the pages and `pages/api/*` functions with no extra config. Add the environment
variables in Project → Settings → Environment Variables.
