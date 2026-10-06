# Grace & Valor Senior Care — Website

Compassionate non-medical senior care in Rowlett, TX. Migrated from a single-file
HTML site into a modern, component-based **Vite + React** application and deployed on **Vercel**.

- **Phone:** (469) 996-5917
- **Address:** 4830 Gordon Smith Dr, Rowlett, TX 75088
- **Payment accepted:** Private pay, Medicaid, VA benefits

## Tech stack

- Vite 5 + React 18
- React Router 6 (client-side routing, lazy-loaded routes)
- react-helmet-async (per-page SEO, Open Graph, Twitter, JSON-LD)
- Vercel serverless functions (`/api`) → Brevo (forms/email)

## Local development

```bash
npm install
cp .env.example .env   # then fill in your Brevo credentials
npm run dev            # http://localhost:5173 — API routes work via a dev middleware
```

```bash
npm run build          # production build to /dist
npm run preview        # preview the production build
```

## Project structure

```
api/                     # Vercel serverless functions (server-side only)
  contact.js             # Contact form handler
  consultation.js        # Consultation request handler
  career.js              # Career application handler (optional résumé upload)
  utils/
    brevo.js             # Brevo email + contact-list integration
    validate.js          # Server-side validation + sanitization
    http.js              # Request parsing, method guard, honeypot, JSON responses
public/
  images/                # All site imagery, served at /images
  favicon*, apple-touch-icon.png, og-image.png, robots.txt, sitemap.xml
src/
  components/            # layout, ui, form, seo components
  data/                  # business info, services, blog posts, navigation, content
  hooks/                 # useForm, useScrollReveal
  layouts/               # RootLayout
  pages/                 # Home, About, Services, ServiceDetail, Careers,
                         # RequestConsultation, Contact, Blog, BlogPost,
                         # PrivacyPolicy, TermsAndConditions, NotFound
  styles/global.css      # Design system (ported + extended)
  utils/                 # validation, structuredData, format, submitForm
```

## Environment variables

Server-side only — **never** prefix Brevo secrets with `VITE_`.

| Variable | Description |
| --- | --- |
| `BREVO_API_KEY` | Brevo API key (secret) |
| `BREVO_SENDER_EMAIL` | Verified Brevo sender address |
| `BREVO_SENDER_NAME` | Sender display name |
| `BREVO_RECIPIENT_EMAIL` | Business inbox that receives submissions |
| `BREVO_LIST_ID` | (optional) numeric Brevo list to upsert contacts into |

Set these in the Vercel dashboard (Project → Settings → Environment Variables) for production.

## Forms & Brevo

Browser → `/api/*` (Vercel function) → Brevo. The API key stays server-side.
Every endpoint performs independent server-side validation (email, phone, required
fields, consultation date not in the past), input sanitization, method validation,
and honeypot anti-spam. Errors return clean JSON and never leak internal details.

## Deployment (Vercel)

1. Push to Git and import the repo in Vercel (framework preset: **Vite**).
2. Add the environment variables above.
3. Deploy. `vercel.json` rewrites all non-`/api` paths to `index.html` so client-side
   routes resolve on direct navigation / refresh.
