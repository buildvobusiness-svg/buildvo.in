# Editorial redesign — review checkpoint

Direction A was approved with “build it”. This is the Home hero checkpoint, following the section-by-section review sequence in the supplied brief. The full redesign is not complete.

## Completed

- Self-hosted Latin Schibsted Grotesk 600, Hanken Grotesk 400/500 and IBM Plex Mono 500 through `next/font/local`.
- Paper, ink and vermilion tokens; 4px corners; hairlines; removal of gradients, glow, blur, decorative marquees, cursor effects, smooth-scroll interception and repeated italic heading accents.
- Primary buttons use ink labels on vermilion to meet normal-text AA contrast. Small links use ink with an accent underline on hover.
- Shared navigation with all 15 services, specific short descriptions, a mobile dialog and keyboard dismissal. Dense footer with the supplied email and phone, legal links and all service/industry routes. No invented founder, address, reviews or client proof.
- Two-line Home headline and a larger interactive CRM concept. Six fictional records drive the pipeline, contacts and reports. Search, owner filtering, empty-state recovery and record selection work. The initial $96,000 total is a sum of those records, not a claim about Buildvo.
- Existing contact form logic, metadata and schema retained. Updated the existing browser audit to recognize the new hero controls.

## Validation at this checkpoint

- `npm run typecheck`: pass.
- `npm run check:content`: pass.
- `node scripts/check-redesign-hero.mjs`: pass.
- Home has no horizontal overflow at 360, 390, 768, 1024 or 1440px.
- Visible interactive elements in the hero, closed header and footer are at least 44px in both dimensions at those sizes.
- Axe WCAG A/AA checks: zero violations in the hero/header/footer at 390 and 1440px, and in the open desktop service menu.
- Demo totals, combined filters, contact records, stage reports, selected-record details and keyboard tabs checked.
- Desktop/mobile navigation and Escape checked. Contact intent selection, inline validation and email-draft preparation checked without sending a message.
- No browser runtime errors in these checks.
- Source scan of application components/styles finds no gradients, box/text shadows, backdrop filters, HeroGlow, Lenis or marquees.

Screenshots and the browser report are in the ignored `test-results/redesign/` directory. The local development site is `http://127.0.0.1:3000`.

## Remaining

Await feedback on the Home hero, as requested in the brief. Then redesign the remaining Home sections individually, the service template and service pages, industries, concepts, company, process, insights and contact. Complete the copy rewrite and real industry imagery. Replace the older dashboard concepts elsewhere with distinct, consistent screens.

The wider site still contains layouts and copy from the original implementation. Full-route production, performance, SEO and accessibility QA belongs to the final stage; this checkpoint does not claim the requested Lighthouse targets. The hosted version has not been updated with this incomplete redesign.

`NEEDS_FROM_ME.md` continues to track missing real project evidence, founder details/photos and unconfirmed business commitments. Concept content stays explicitly identified as fictional until replaced.
