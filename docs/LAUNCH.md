# Launch guide: accounts, Claude and Google

This guide follows on from the Vercel-only setup in [DEPLOYMENT.md](DEPLOYMENT.md).

## 1. Free for everyone

The site is completely free: every feature (audits, AI analysis, Ask AI chat, compare, exports) is available to every user with no daily limit and no paid plans. There is no payment provider and no usage database to set up. The old `/pricing` link now opens the free section of the home page.

## 2. Accounts (optional)

With the Firebase keys set, visitors create a free account (name, email and password, or Google) before running an audit. Without them, anyone can use the site without an account. Per-visitor hourly rate limits stay on either way, so one visitor can't use up your AI provider's quota.

### Firebase (sign-in)

1. Go to console.firebase.google.com → **Add project** (Google Analytics is optional).
2. **Build → Authentication → Get started**. Enable **Email/Password** and **Google**.
3. **Authentication → Settings → Authorized domains → Add domain**: add your site domain, for example `web-zeta-peach-60.vercel.app` (and your own domain later).
4. Click the gear icon → **Project settings → General → Your apps → Web (`</>`)**. Register the app and copy the values from `firebaseConfig`.

### Keys to add in Vercel

In **Vercel → Project → Settings → Environment Variables**, add these and then redeploy:

| Name                               | Where to find it                                   |
| ---------------------------------- | -------------------------------------------------- |
| `NEXT_PUBLIC_FIREBASE_API_KEY`     | Firebase `firebaseConfig.apiKey`                   |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase `firebaseConfig.authDomain`               |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID`  | Firebase `firebaseConfig.projectId`                |
| `NEXT_PUBLIC_FIREBASE_APP_ID`      | Firebase `firebaseConfig.appId`                    |
| `ANTHROPIC_API_KEY`                | Claude key from console.anthropic.com (section 3)  |

Without the Firebase keys the site stays open to everyone, still free.

## 3. Claude answers your customers

When `ANTHROPIC_API_KEY` is set, Claude writes every AI analysis and answers the "Ask AI" chat, streaming each reply as it is written.

1. Go to console.anthropic.com and sign up or log in.
2. Open **Settings → Billing** and add credit (pay as you go).
3. Open **Settings → API Keys → Create Key**, give it a name, and copy the key (it starts with `sk-ant-`). You can only see it once.
4. In Vercel, add the environment variable `ANTHROPIC_API_KEY` with that key, then redeploy.
5. Optional: add `ANTHROPIC_MODEL`. The default is `claude-opus-5-5`, the most capable. `claude-sonnet-5-5` costs about half as much, and `claude-haiku-5-5` is far cheaper per answer.
6. Optional: in **Settings → Limits**, set a monthly spend limit.

Rough cost with the default model: an analysis is 3 requests that each send about 5,000 tokens of report data, and each chat question sends the report again (cached after the first question, which makes follow-ups cheaper). Since the site is free with no daily limit, set a monthly spend limit (step 6) to cap your costs.

If you also keep an OpenAI-compatible key (`AI_API_KEY`), it is used automatically as a backup when Claude is busy or down.

## 4. SEO built into the site

- A page title, description and canonical URL on every public page. Private pages (reports, login) are marked `noindex`.
- Open Graph and Twitter cards with a generated 1200×630 preview image (`/opengraph-image`), so links look good on Facebook, WhatsApp, LinkedIn and X.
- `/sitemap.xml` and `/robots.txt`. Robots blocks `/api/`, `/reports/`, `/billing/` and `/login`.
- Structured data (JSON-LD) for Organization, WebSite, SoftwareApplication (free offer), and FAQPage.
- One `h1` per page with an ordered `h2`/`h3` structure, alt text and labels on links and images, and no horizontal scroll on phones.
- Fast pages: the landing page is static, about 164 kB of JavaScript on first load, with self-hosted fonts and no external images.

Set `NEXT_PUBLIC_SITE_URL` to your final domain (for example `https://metaadsanalyzer.com`) so canonical links and the sitemap use it. On Vercel, the production domain is used automatically when this variable is empty.

## 5. Get listed on Google

1. Optional but recommended: buy a domain and add it in **Vercel → Project → Settings → Domains**. A real domain looks more trustworthy and is easier to rank than `*.vercel.app`.
2. Open search.google.com/search-console and click **Add property → URL prefix**. Enter your site URL exactly, for example `https://web-zeta-peach-60.vercel.app/`.
3. Choose **HTML tag**. Copy only the code inside `content="..."`.
4. In Vercel, add the environment variable `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` with that code, then redeploy.
5. Back in Search Console, click **Verify**.
6. Go to **Sitemaps**, enter `sitemap.xml`, and click **Submit**.
7. Go to **URL inspection**, paste your home page URL, and click **Request indexing**.

Google usually shows a new site within a few days to a few weeks. To rank higher over time:

- Get links from other sites (directories such as Product Hunt, marketing forums, your social profiles).
- Add helpful articles, for example "How to read a Facebook Ads report" or "What is a good ROAS".
- Check **Performance** and **Page experience** in Search Console every month.
