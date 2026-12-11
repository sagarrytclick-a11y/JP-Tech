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

## Deploying to Cloudflare Workers

This app deploys to Cloudflare Workers through the
[OpenNext Cloudflare adapter](https://opennext.js.org/cloudflare)
(`@opennextjs/cloudflare`). `wrangler.jsonc` and `open-next.config.ts` hold the
Worker configuration.

### Prerequisites

- Node.js 20.9+ and npm
- A Cloudflare account (the Free plan works: the built Worker is ~2.1 MiB
  gzipped, under the Free plan's 3 MiB limit).
- `npx wrangler login`

### Configure production secrets

Set every value from `.env` as a Worker secret (or in the dashboard under
Workers & Pages → `jp-technologies` → Settings → Variables and Secrets):

```bash
npx wrangler secret put MONGODB_URI
npx wrangler secret put JWT_SECRET
npx wrangler secret put ADMIN_PASSWORD
# ...repeat for SMTP_*, IMAGEKIT_*, GROQ_*, NOTIFICATION_EMAIL, EMAIL_CC
```

`NEXT_PUBLIC_*` variables are inlined by `next build`, so export them (or put
them in `.env.production`) before deploying:

```bash
export NEXT_PUBLIC_SITE_URL=https://jptechnologies.co
npm run deploy
```

### Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Next.js dev server (Node.js runtime) |
| `npm run build` | Build the Cloudflare Worker bundle (runs `opennextjs-cloudflare build`) |
| `npm run build:next` | Plain Next.js build (`next build`) without the Worker bundle |
| `npm run preview` | Build and run the app in the local Workers runtime |
| `npm run deploy` | Build and deploy the Worker to Cloudflare |
| `npm run upload` | Build and upload a new Worker version without promoting it |
| `npm run cf-typegen` | Regenerate `cloudflare-env.d.ts` from `wrangler.jsonc` |

### Workers Builds (Git-connected deploys)

If you connect the repo in Cloudflare Workers Builds, use:

- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy` (or `npm run deploy`)

`npm run build` produces `.open-next`, and `wrangler deploy` detects the
OpenNext project and hands off to `opennextjs-cloudflare deploy`. A deploy
without a prior OpenNext build fails with "Could not find compiled Open Next
config".

### Cloudflare notes

- Database connections are opened per request in `lib/db.ts`; Cloudflare does
  not allow sockets to be reused across requests.
- SMTP works through `nodejs_compat`. Cloudflare blocks port 25, so keep
  `SMTP_PORT=465` (implicit TLS) or `587` (STARTTLS).
- `next/image` runs with `unoptimized: true`, so images are served as uploaded
  (no billed Cloudflare Images transformations). Keep source images reasonably
  sized.
- The Free plan allows 10 ms of CPU time per request. Static pages are served
  straight from the assets binding, but dynamic routes (`/blogs`, `/careers`,
  the admin APIs) do server rendering and DB work; watch
  Workers & Pages → `jp-technologies` → Logs after deploy. If you see
  "exceeded CPU time", either upgrade to Workers Paid ($5/month, 30 s CPU) or
  add caching in front of those routes.
- After the first deploy, attach the domain under Workers & Pages →
  `jp-technologies` → Settings → Domains & Routes.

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
