# Golden Hour — foundations review

17 October 2026. The current Golden Hour brief supersedes the previous editorial direction. **Steps 1 and 2 are implemented; awaiting the requested Step 2 approval.** The website redesign as a whole is not complete.

## Review

- Local foundation review: http://localhost:3000/design-preview
- Current site with the new shared foundation: http://localhost:3000
- The review page demonstrates typography, palette, glass, buttons, radius scale and theme control. It is noindex, not in the sitemap, and returns 404 outside development. It is not the proposed Home layout.
- Screenshots: `test-results/golden-hour/foundations-light-1440.png`, `foundations-dark-1440.png`, `foundations-light-390.png`, `foundations-dark-390.png`. Matching Home viewport screenshots are in the same directory.

## Implemented

- Updated audit in `GOLDEN_HOUR_AUDIT.md`; old `DESIGN_AUDIT.md` explicitly archived. Updated missing-content/evidence checklist.
- Supplied light/dark color tokens and Tailwind 4 CSS theme in `app/tokens.css`. Removed the previous palette declarations.
- Self-hosted Newsreader normal/italic variable fonts, Hanken Grotesk 400/500/600, and JetBrains Mono via `next/font/local`, all with swap.
- Shared radius scale, dark primary pills with circular arrows, copper focus rings, consistent label type and rounded product frames.
- Glass/strong glass/dark glass, solid unsupported-browser fallback, lower blur on mobile and reduced-motion/slow-update devices. Glass is demonstrated only over licensed architecture photography, with two blurred surfaces and no decorative gradients.
- Light-default theme, pre-paint stored preference, keyboard-operable toggle, cross-tab synchronization and storage-unavailable fallback. Final dock placement remains Step 4.
- Local photo derivatives with source attribution; 67KB desktop and 40KB mobile. No reference photos, fictional people, awards, statistics or client claims added.

## Verified

- TypeScript and content checks pass.
- `npm run build` passes, including all 52 generated pages. A temporary production server returns 200 for Home and sitemap, and 404 for `/design-preview`; the review route is absent from sitemap. The temporary server was stopped after verification.
- `scripts/check-foundations.mjs`: 28 viewport checks covering Home and the preview in both themes at 360, 390, 768, 1024, 1280, 1440 and 1920px; no horizontal overflow.
- 14 route/theme smoke checks across service, industry, contact, company, process, work and insights pages; correct HTTP 200, one H1, and persistent theme.
- Axe WCAG A/AA: no violations in the preview or current header/hero/footer at 390 and 1440px, in both themes. This is scoped verification, not a full-site accessibility certification.
- Theme persists through reload/navigation, supports keyboard use and invalid-preference fallback. Home remains readable with JavaScript disabled. Actual stage radius and computed backdrop blur checked.
- Existing `scripts/check-redesign-hero.mjs` passes: demo filters/totals/tabs/record details, all 15 service links, Escape/focus return, mobile dialog, contact intent, validation and email draft. No message sent.
- No runtime errors in these browser checks. Rendered desktop/mobile screenshots inspected.
- Full production Lighthouse/Core Web Vitals and all-route final QA remain Step 10.

## Next approval and remaining work

The user explicitly requested: “Tokens … Screenshot. Wait for approval.” Stop here for review. Next is the original circular badge/wordmark options, favicon, OG template and `BRAND.md`, followed by the user's brand choice. The old OG route retains its old font dependency until that checkpoint.

Then proceed through floating navigation/dock, the photographic Home hero, remaining Home sections one at a time, all templates, copy and imagery, and final QA. Existing routes, forms, analytics/consent and SEO are retained. No hosted deployment is performed at this unfinished local review checkpoint.
