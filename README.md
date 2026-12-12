# JP Technology

Custom web app development company website built with Next.js, React, and Tailwind CSS.

## Local development

```bash
npm install
npm run dev
```

## Environment variables

Create `.env` and fill in:

```env
ADMIN_USER=
ADMIN_PASSWORD=
JWT_SECRET=
MONGODB_URI=
NOTIFICATION_EMAIL=
EMAIL_CC=
SMTP_HOST=
SMTP_PORT=
SMTP_SECURE=
SMTP_USER=
SMTP_PASS=
SMTP_FROM=
IMAGEKIT_PRIVATE_KEY=
IMAGEKIT_URL_ENDPOINT=
GROQ_API_KEY=
GROQ_MODEL=
```

- `ADMIN_USER` / `ADMIN_PASSWORD` — username and password for `/admin`
- `NOTIFICATION_EMAIL` — inbox (or comma-separated inboxes) that receives project enquiries and career applications
- `EMAIL_CC` — optional comma-separated addresses copied on every enquiry and career email
- `JWT_SECRET` — secret used to sign admin session tokens
- `MONGODB_URI` — MongoDB connection string used to store enquiries, blog posts, and career applications
- `SMTP_*` — Nodemailer SMTP settings used for enquiry and career notification emails
- `IMAGEKIT_PRIVATE_KEY` / `IMAGEKIT_URL_ENDPOINT` — required for all uploads (blog covers, career resumes, and optional enquiry attachments). Files are never stored on the server, so these must be set for uploads to work.
- `GROQ_API_KEY` / `GROQ_MODEL` — server-side Groq credentials for the AI chat widget. `GROQ_MODEL` defaults to `openai/gpt-oss-120b`.
- `NEXT_PUBLIC_SITE_URL` — canonical site URL used in metadata, sitemap, RSS and schema (defaults to Netlify's `URL`, then `https://jptechnologies.co`)
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — optional Google Search Console verification code (rendered as a meta tag)
- `NEXT_PUBLIC_BING_SITE_VERIFICATION` — optional Bing Webmaster verification code (rendered as a meta tag)

See [SEO.md](./SEO.md) for the full SEO setup and launch checklist.

## Email check

```bash
node scripts/test-smtp.mjs        # verify SMTP login only
node scripts/test-smtp.mjs --send # verify login and send a real test email
```

## Deploying to Vercel

This app deploys to [Vercel](https://vercel.com) as a standard Next.js project
(no adapter or extra configuration needed).

### Steps

1. Import the repo in Vercel (Framework preset: **Next.js**).
2. Add the environment variables from `.env` under
   Project → Settings → Environment Variables (for all environments):
   `ADMIN_USER`, `ADMIN_PASSWORD`, `JWT_SECRET`, `MONGODB_URI`,
   `NOTIFICATION_EMAIL`, `EMAIL_CC`, `SMTP_*`, `IMAGEKIT_*`, `GROQ_*`.
   `NEXT_PUBLIC_SITE_URL` is optional; Vercel's own URL is used as a fallback.
3. Deploy (`npm run build` is plain `next build`).

### Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Next.js dev server |
| `npm run build` | Production build (`next build`) |
| `npm start` | Serve the production build locally |
| `npm run lint` | ESLint |
| `npm run test:smtp` | Verify the SMTP settings |

### Vercel notes

- `lib/db.ts` caches the Mongoose connection on `globalThis`, so warm
  serverless functions reuse it and concurrent cold requests share a single
  connection attempt.
- SMTP needs outbound TCP; Vercel allows ports 465 (implicit TLS) and 587
  (STARTTLS), so keep `SMTP_PORT` at one of those.
- The canonical URL resolves from `NEXT_PUBLIC_SITE_URL`, then Vercel's
  production URL, then `https://jptechnologies.co` (see `lib/site.ts`).
- Attach the custom domain under Project → Settings → Domains.

## Deploying to Netlify

Netlify's secret scanner looks for the values of environment variables marked
as secrets inside the build output. A few values in this project are ordinary
configuration (not secrets) and also appear as literals in the bundle, so they
trigger false positives:

- `ADMIN_USER` — the value `admin` appears in route paths such as `/admin/blogs/page`
- `GROQ_MODEL` — the model id is also the fallback in `app/api/chat/route.ts`
- `SMTP_HOST` — `smtp.gmail.com` appears in the mailer code and dependency strings

Fix it in Netlify (Project configuration → Environment variables) by adding:

```env
SECRETS_SCAN_OMIT_KEYS=ADMIN_USER,GROQ_MODEL,SMTP_HOST,SMTP_USER,SMTP_PORT,SMTP_SECURE,SMTP_FROM,NOTIFICATION_EMAIL,EMAIL_CC,IMAGEKIT_PUBLIC_KEY,IMAGEKIT_URL_ENDPOINT
```

Apply it to all deploy contexts, then clear the build cache (Deploys → Options
→ Clear cache) and trigger a new deploy. Real secrets (`ADMIN_PASSWORD`,
`JWT_SECRET`, `MONGODB_URI`, `SMTP_PASS`, `IMAGEKIT_PRIVATE_KEY`,
`GROQ_API_KEY`) stay protected and are still scanned.

Alternatively, delete and re-add the non-secret variables without selecting
`Contains secret values` (Netlify does not allow un-flagging a variable once it
is marked secret), or use a unique admin username that does not appear in
route paths (for example `jp.ops`).
