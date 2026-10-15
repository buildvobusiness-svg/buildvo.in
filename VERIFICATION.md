# Verification and launch status

The website is implemented and suitable for private review. Public-launch acceptance is **not complete**.

## Passed locally

- Production Next.js build and TypeScript compilation.
- All 43 sitemap pages return 200, with one unique H1, a unique title and description, and a self-referencing canonical.
- Search titles are 50–60 characters and descriptions are 140–160 characters after the final editorial correction.
- 10 lead-intake tests: validation, consent, unavailable services, origin checks, honeypot, Turnstile hostname/action binding, rate limiting, body-size limits, and storage-failure behavior.
- Browser interaction checks: desktop navigation and Escape, modal mobile navigation, CRM tabs and search, portfolio filtering, intent-aware form selection, form errors, email draft preparation, and 404 search.
- Homepage viewport checks at 360, 390, 768, 1024, and 1440 pixels: no horizontal overflow.
- Server-rendered homepage content remains available without JavaScript.
- Automated axe WCAG checks on Home, CRM, one article, and Contact: no reported violations after correction.
- Lighthouse Accessibility, Best Practices, and SEO scored 100 on Home, CRM, and one article with production indexing enabled. Private review remains noindex intentionally.
- Local Lighthouse runs reported zero cumulative layout shift.
- The generated 1200×630 social image was checked to return an image successfully; its saved preview is about 59 KB.

## Not yet accepted

- The requested 95+ mobile Performance and sub-2-second LCP targets were not achieved consistently. A representative optimized run measured Home 93, CRM 92, and Article 94, with simulated LCP around 3.0–3.2 seconds. Later CSS/font experiments were reverted because they did not improve results. Validate and tune against the final hosting environment before public launch.
- Field INP requires real-user measurements; it cannot be established by these local checks. Lighthouse total blocking time is not a substitute for field INP.
- Live PostgreSQL persistence, Resend delivery, Turnstile, booking, and analytics have no supplied external credentials. Their implementation and failure paths are present; no live end-to-end submission or external notification has been sent. Email draft and WhatsApp links use the supplied real contact details.
- Google Rich Results Test and Search Console submission have not been performed against a public domain. The JSON-LD parses locally and represents only supplied business facts and visible page content.
- Founder identity/photo, legal registration/address/tax details, exact response-time promise, starting price, social accounts, real projects, and real reviews remain unconfirmed or absent. No invented proof is published.
- Privacy and terms are working website copy and require confirmation against the business's actual identity, providers, and retention practices.

## Review deployment

The Sites version is owner-private and static. It includes the email-draft inquiry flow and real WhatsApp link. The full Next.js source retains its Node API for deployment to Vercel or another Node host after configuration.

Local detailed reports and screenshots are in `test-results/`; they are deliberately excluded from source publication. See `README.md` for setup, content locations, and activation steps.
