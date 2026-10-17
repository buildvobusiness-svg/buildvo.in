# Buildvo — Golden Hour audit

17 October 2026 · Asia/Calcutta

The latest brief replaces the earlier editorial direction. The reference images are structural guidance only: no copied marks, text, images, or exact compositions. The active sequence is audit → foundations approval → brand choice → navigation approval → hero approval → individual sections → templates → copy and imagery → final QA.

## Current implementation

Next.js App Router, Tailwind 4, React components, local MDX, and Prisma-backed optional intake. Tailwind uses CSS-first `@theme`; there is no `tailwind.config` to update. Use the existing CSS configuration.

The previous design uses Schibsted Grotesk, Hanken Grotesk and IBM Plex Mono; paper, ink and vermilion; predominantly 4px corners; a flat sticky header; an interactive CRM table; indexed service rows; and repeated full-width sections. The original public assets contain no photographs. The approximately 5,100-line global stylesheet uses semantic color aliases, allowing a foundation change without rewriting route behavior.

The current CRM demo has coherent fictional records, filters, accessible tabs, record details, and calculated totals. Three case studies are explicitly labeled concepts. No verified founder identity, portraits, reviews, delivery statistics, process video, or booking URL are present. Current commitments describe terms to agree; they do not confirm a 12-hour reply, fixed durations, universal NDA-before-call, or peer review.

## Required changes

| Area and source | Change | Stage |
| --- | --- | --- |
| `app/layout.tsx`, global CSS, hero CSS module | Supplied warm palette, Newsreader/Hanken/JetBrains, radii, glass/fallbacks, default light and persistent dark theme. Remove superseded foundation rules at source. | 2 |
| Wordmark, favicon, social preview, OG route | Original circular mark options, wordmark pairing, favicon, OG template and `BRAND.md`. Existing assets stay until the brand choice. | 3 |
| `components/header-client.tsx` | Floating nav, active pill, linked parent destinations, three-column Services panel, search, dock, mobile sheet and bottom actions. Preserve real links, keyboard dismissal and focus. | 4 |
| `components/home-hero.tsx`, `crm-demo.tsx` | Photographic rounded stage, exact brand line, copper accent, annotated CRM, slim keyword list, three bottom cards and brand badge. Preserve demo disclosure. | 5 |
| Home services and CRM | Asymmetric bento, image-backed flagship stage, consistent demo data and meaningful annotations. | 6 |
| Work cards and industry artwork | Distinct concept screens, swipeable project cards, seven-industry image mosaic, filters and pager. Avoid reusing one dashboard for every project. | 6 |
| Process, automation, commitments | Five-step photographic stage, concrete automation mini UIs, checkable commitments. Durations and stronger promises require confirmation. | 6 |
| Founder and reviews | Hide reviews until supplied. Add founder block only with real identity, photo and biography. No invented people, clients, awards or metrics. | 6 |
| Insights, FAQ, inquiry and footer | Varied rounded layouts, readable glass panels, one closing inquiry stage, rounded charcoal footer. Preserve FAQ schema and real contact paths. | 6 |
| Services, industries, case studies and other routes | Apply approved compositions to existing templates; retain URLs, metadata, canonicals and schema. | 7 |
| TS data, route copy and MDX | Short, specific language. Scan all banned phrases. Preserve truthful concept labels and integration limits. | 8 |
| Images | Architecture/landscape sources with provenance, unified grade, local WebP/AVIF, responsive crops and alt text. Never imply stock scenery is real Buildvo work. | 9 |
| Motion, accessibility and performance | Incremental motion, reduced-motion support, blur budget, production Lighthouse and cross-route QA. Add desktop Lenis only with appropriate keyboard/focus behavior. | 10 |

## Foundations scope

- `app/tokens.css` owns palette, aliases, Tailwind tokens, radii and glass. Old palette declarations are removed rather than overridden at the end of the stylesheet.
- Existing routes receive the new foundations now; their layouts change at their specified checkpoint. Remove layout-specific CSS alongside its component replacement, rather than deleting styles still used by routes.
- Text cards use stronger glass opacity for readability. Dark text panels use a stronger charcoal fill; the brief's lighter dark-glass token remains available. Blur reduces on mobile, reduced-motion and slow-update devices.
- Copper is for large words, markers, circles and focus. Small text uses ink or cream. Normal-sized copper text does not meet AA on every light surface.
- `/design-preview` is a development-only token review, noindex and absent from the sitemap. It returns 404 outside development. It is not the new Home hero.
- Theme controls temporarily appear in the existing header and preview toolbar. Final dock/mobile placement belongs to Step 4.

## Preservation and verification

Keep titles, descriptions, canonicals, JSON-LD, sitemap, robots, llms, analytics/consent, form validation, email-draft fallback and direct-delivery backend. Never represent an unavailable external service as a successful submission.

At this checkpoint, check both themes and overflow at 360, 390, 768, 1024, 1280, 1440 and 1920px, capture actual rendered screenshots, and run type/content and existing interaction checks. Full production Lighthouse, all-page accessibility certification and Core Web Vitals remain Step 10.

See `NEEDS_FROM_ME.md` for missing evidence and `REDESIGN_PROGRESS.md` for the verified checkpoint.
