# Buildvo visual refresh

## 18 October 2026 - dedicated imagery update

The user requested different, relevant images for each section and service after noticing the repeated three-image set. Added 48 original images with the built-in image generation tool and integrated all of them. The homepage now contains 19 distinct images, and all 15 services, 7 industries, 6 articles, and 3 concepts have dedicated artwork. Eight page introductions, three service-group introductions, and six home sections also have their own images. The existing home hero, Design card, and Automate card each retain one of the earlier originals.

Service cards and hover/focus previews show the matching service image. Industry tiles and concept covers now use relevant generated scenes. The inner-page closing invitation uses a text layout, removing another source of repetition. Useful coded interface demos, concept labels, article content, and contact behavior are retained.

Source PNGs and exact prompts are documented in `assets-raw/visual-library/manifest.json`. Responsive 480/960/1536px WebP derivatives total 8.3 MB across all sizes, with lazy loading below the fold and dedicated alt text. The client catalog contains only file references and alt text.

Verified for this update:

- Production build passes with 52 generated pages; TypeScript and content checks pass.
- Image-library check passes: 48 different source hashes, 144 valid WebP files, all images used, 41 page visits with no repeated images within the page, 15 matching service previews, and smaller mobile image sources.
- Full site check passes: all 43 sitemap pages, metadata, schema, five home widths, representative accessibility scans, and contact/navigation/filter/demo interactions. No external message was sent.
- Visual check passes: 44 route/theme/viewport combinations, no overflow or broken images, no runtime errors, and no homepage Axe violations in light/dark at 390/1440px.
- Inspected full desktop/mobile home captures, service cards and navigation preview, and mobile service/concept pages. Screenshots and reports are under `test-results/visual-library/` and `test-results/visual-refresh/`.
- Refreshed the local private-review export in `out/` (50 generated pages and all 144 new image files), restored the Node-only routes, and restarted the development preview at `http://127.0.0.1:3000`. The export is prepared locally and has not been published.

Changes remain local. The earlier remote source/publishing rejection remains unresolved; no remote action was retried for this update.

## 18 October 2026 - earlier visual refresh

The user's request to replace the unrelated hero, add imagery across the site, and reduce text authorizes this visual refresh beyond the earlier foundation checkpoint. The warm palette, type, navigation, contact flows, and concept labels are preserved.

- Replaced the glass-house hero with an original software workspace showing CRM and application screens.
- Added original product-design and automation images; mobile sources and lazy loading keep the assets small.
- Rebuilt the homepage around three visual disciplines, the interactive CRM, concepts, an illustrated process, and concise AI content. Removed repeated commitment, engagement, and contact sections; detailed information remains on the inner pages.
- Updated services, company, process, contact, careers, industry, and article pages. Shortened repeated boilerplate and made service/industry capability details expandable.
- Updated the service menu's imagery, article covers, and shared closing invitation.
- Source files and generated artwork remain local. Automatic approval review rejected connection to the existing private Git destination because code egress/publication requires explicit user approval. No source was pushed and no deployment was performed.

The foundation notes below are historical, not a new approval requirement.

### Visual refresh verification

- Final production build passes (52 generated pages). Production smoke verified CSS/assets, design tokens, and 390/1440px layout; the final home screenshots come from the production build.
- Final private static review build passes (50 generated pages), with the updated hero and all referenced CSS/JS/image/font assets present in `out/`. Node-only source routes were restored after export. The development server was then started at `http://127.0.0.1:3000` at the user's request.
- `scripts/check-site.mjs`: all 43 sitemap pages return 200, unique metadata/H1s and valid schema; home has no horizontal overflow at 360, 390, 768, 1024, and 1440px. Representative home/service/article/contact Axe scans found no violations.
- `scripts/check-visual-refresh.mjs`: 44 combinations across 11 page templates, 390/1440px, and light/dark themes. No overflow, broken images, duplicate H1s, or browser runtime errors. Homepage Axe scans passed in both themes/sizes.
- CRM tabs/search, portfolio filters, desktop/mobile navigation and Escape, 404 search, contact intent/validation/email draft, capability keyboard disclosures, and a JavaScript-disabled homepage all passed. No external message was sent.
- Final screenshots: `test-results/visual-refresh/home-light-1440.png`, `home-light-390.png`, both dark counterparts, full homepage captures, and desktop service/company/process captures.
- `scripts/check-content.mjs` passed; concept labels and original article content remain intact.

## Archived foundation checkpoint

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
