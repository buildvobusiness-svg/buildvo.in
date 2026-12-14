# Buildvo

The active design keeps the **Golden Hour** palette and typography, with 48 additional content-specific illustrations, a shorter homepage, visual service cards, illustrated inner pages, and expandable capability details. All 15 services have dedicated artwork; the homepage has 19 distinct images. The 18 October visual refresh is implemented locally; publication is pending approval for access to the existing private source repository. See [REDESIGN_PROGRESS.md](./REDESIGN_PROGRESS.md) and [ASSET_SOURCES.md](./ASSET_SOURCES.md).

A Next.js App Router marketing website with 15 service pages, 7 industry pages, 3 clearly labeled concept studies, 6 MDX articles, company/process/careers/contact/legal pages, and a searchable true 404.

## Run locally

Use Node 22 and npm. In this workspace a portable Node installation is at `D:\buildvo web\.tools\node-v22.23.3-win-x64`.

```powershell
$env:Path = 'D:\buildvo web\.tools\node-v22.23.3-win-x64;' + $env:Path
Set-Location -LiteralPath 'D:\buildvo web\buildvo'
npm.cmd install
Copy-Item .env.example .env.local
npm.cmd run dev
```

Production: `npm run build`, then `npm start`. The marketing pages are statically generated; `/api/leads` and `/og` run on Node. Deploy the project root to Vercel or another compatible Node host. Use HTTPS and set the canonical origin to `https://buildvo.com`. A permanent www redirect is defined in `next.config.ts`; configure both hostnames at the hosting provider.

## What is ready

- Light-default Golden Hour design with local Newsreader, Hanken Grotesk and JetBrains Mono, persistent dark mode, and original software, product-design, and automation imagery.
- Responsive layouts, full-screen mobile navigation, keyboard-operable menus and CRM tabs, reduced-motion support, scroll reveals, and desktop Lenis scrolling.
- Interactive pipeline/contacts/reports concept, search, reporting-period toggle, service hover previews, portfolio filters, article categories, FAQ disclosures, timezone clocks, 404 search, and downloadable planning documents.
- Email and WhatsApp use the owner's supplied details. The WhatsApp number assumes India's +91 country code based on the supplied Indore location.
- The inquiry form validates a brief and prepares an email for the visitor to review and send. It never presents an unsent draft as a submitted inquiry.
- Direct form submission is implemented behind an explicit configuration flag: Zod, Turnstile hostname/action checks, honeypot, origin checks, bounded bodies, a PostgreSQL rate window, idempotent lead persistence, queued Resend email, optional webhook, and a thank-you route.
- Unique metadata, canonical links, breadcrumbs, Organization/WebSite/ProfessionalService/Service/FAQ/Article JSON-LD, sitemap, robots, llms.txt, and generated social images.
- Analytics are opt-in globally. GA4 and Clarity are absent until configured and accepted. Booking embeds load only on request.

## Connect direct inquiry delivery

1. Provision PostgreSQL and set `DATABASE_URL` on the host. Never use a `NEXT_PUBLIC_` prefix for secrets.
2. Run `npx prisma migrate deploy` with the database environment available. The initial SQL migration is committed.
3. Verify a sender domain in Resend. Set `RESEND_API_KEY`, `RESEND_FROM`, and `LEAD_NOTIFICATION_EMAIL`. The owner's Gmail address is the destination; it must not be used as an unverified Resend sender.
4. Register the production hostname in Cloudflare Turnstile. Set the public site key, server secret, and exact `TURNSTILE_HOSTNAMES` allowlist. The widget action is `contact`.
5. Set `NEXT_PUBLIC_SITE_URL` to the exact HTTPS origin and `NEXT_PUBLIC_LEAD_FORM_ENABLED=true`, then rebuild. Public environment variables are build-time values in Next.js.
6. Submit a controlled test inquiry and verify the database row, email, any configured webhook, thank-you navigation, and consented `generate_lead` event. No real external submission has been sent during development.

The API returns success only after durable storage. Delivery uses Next.js `after()` and records `SENT` or `FAILED` status. Schedule `npm run notifications:retry` with the same environment to retry pending/failed notifications. Resend receives a stable idempotency key. A custom webhook receives a lead reference, service, and budget rather than the full inquiry; Slack receives a compatible text payload. A WhatsApp provider needs an HTTPS adapter matching its API requirements.

The deployment proxy must overwrite `X-Forwarded-For` with trusted client information. Restrict direct backend exposure if using a custom Node host. Turnstile remains mandatory for direct submission. Rate-window records are removed after expiry. Set and document a lead-retention policy for the business.

## Content and business configuration

- `data/services.ts`: the confirmed service catalog and detailed capability copy.
- `data/industries.ts`: proposed industry workflows and related concept links.
- `data/site.ts`: contact information, region list, optional booking/social links, and working approach.
- `content/insights/*.mdx`: frontmatter, reading time, categories, and article body.
- `content/case-studies/*.mdx`: currently independent concepts, always labeled as such.
- `data/seo.ts`: concise search-title overrides and description-length helpers.
- `public/documents/`: editable planning templates.

All fifteen services were confirmed by the owner. No real projects were supplied. Do not remove the concept labels until replacing the examples with verifiable work. There are no fabricated clients, reviews, performance claims, awards, team biographies, starting prices, or business registrations. Founder photos, team photos, testimonials, and proof counters are intentionally absent until real evidence is provided.

The brief's 12-hour response promise and starting price remain disabled until confirmed. Add optional values in `.env.local` or the deployment environment. Add a confirmed Cal.com/Calendly URL to activate the calendar. No fake scheduling account is linked.

## Before public launch

- Confirm the legal contracting identity, registered address, applicable tax details, retention schedule, and final privacy/terms wording. The current legal pages are transparent working copy, not a verified legal/compliance assessment.
- Configure and test direct lead delivery if desired; email and WhatsApp already provide real contact paths.
- Add the actual booking URL, social profiles, analytics IDs, and Search Console verification value if used.
- Replace concepts with real case evidence when available. Verify any response-time, review, award, or pricing claim before adding it.
- Set `NEXT_PUBLIC_ALLOW_INDEXING=true` only for the public production release and rebuild. Staging and the private Sites review remain noindex.
- Run production Lighthouse and real-device checks. Google Rich Results Test and Search Console submission require the final public origin. Lighthouse scores and field INP are measurements, not guarantees.
- Submit the sitemap in Search Console and set up business/directory profiles from verified company details. This work does not create those external accounts.

## Private Sites review

The native Sites deployment is a **private static review**. The full source remains a normal Next.js/Node project for Vercel. `npm run build:preview` temporarily sets aside Node-only route directories, creates a static export with direct intake disabled and indexing blocked, and restores those directories in a `finally` block. No source backend is deleted. A static review uses the real email-draft and WhatsApp flows; it cannot host PostgreSQL/Resend intake.

The Site identity is preserved in `.openai/hosting.json`. `BUILDVO_PREVIEW_ORIGIN` can override the private review origin. The private export uses that origin for canonical metadata and a static social preview. Production keeps per-page `/og` images.

## Verification

```text
npm run build
npm test
npm run check:content
npm run check:site
```

`check:site` expects the production server at `http://127.0.0.1:3000` and installed Chrome. Set `TEST_ORIGIN` or `CHROME_PATH` as needed. It checks every sitemap page, metadata uniqueness, H1s, canonical links, schema JSON, accessibility on representative pages, five viewport widths, and key interactions. Reports and screenshots are local-only under `test-results/`.

Automated checks do not prove legal compliance, validate external credentials, establish field performance, or replace manual assistive-technology review.
