# Archived editorial audit

Superseded on 17 October 2026 by the user's Golden Hour brief. This file records the previous direction only. See [GOLDEN_HOUR_AUDIT.md](./GOLDEN_HOUR_AUDIT.md) for the active audit and review sequence.

Date: 16 October 2026 (Asia/Calcutta). Status: **awaiting design approval; no application code changed**.

The main issue is repetition: italic serif headings, tiny numbered labels, many muted amber shades, and the same miniature dashboard used to represent different products. The site already has useful service descriptions, an indexed homepage service list, functional inquiry paths, and explicit concept disclosures. Those should survive the redesign.

This is the approval checkpoint requested in the redesign brief: “Then STOP and show me the audit and the chosen design direction … for approval before editing any code.” Direction A is the recommendation. The later instruction to wait for approval takes precedence over treating silence as permission to implement.

## 1. Audit

Reviewed the application layout, global CSS, all pages and shared components, service/industry/site/SEO/FAQ data, all nine MDX entries, public assets and documents, contact backend, Prisma schema/migration, configuration, verification scripts and existing verification notes. Visually checked the saved 1440px homepage screenshot against the unchanged application source. This is a source/design audit, not a fresh full browser or Lighthouse certification.

The project uses Tailwind 4 through `@import` and `@theme` in `app/globals.css:1` and `app/globals.css:2`, with `postcss.config.mjs:1`. There is no `tailwind.config` file to update. Proposed tokens belong in the existing CSS theme and font setup.

Locations refer to the current files before redesign. Several files contain a whole component or CSS group on one physical line; selector/component names below identify the exact part of those lines. **High** affects credibility or the main visual impression; **medium** creates repetition, readability, or usability problems; **low** is localized or records a requested tell that is absent.

### Typography

| Tell | Where found | Severity (high/medium/low) | Replacement planned |
| --- | --- | --- | --- |
| Listed default fonts or system font as the main face | Not found as the primary face. `app/layout.tsx:12`, `app/layout.tsx:13`, `app/layout.tsx:14` load Instrument Serif, Geist and JetBrains Mono. `app/globals.css:4` supplies Arial/Georgia fallbacks. The current families still differ from the requested direction. | low | Schibsted Grotesk 600, Hanken Grotesk 400/500, IBM Plex Mono 500; local Latin font files through `next/font`, with swap. |
| Headings use the same weight and predictable size relationship | `app/globals.css:4`: all H1/H2 use Instrument Serif 400. Repeated serif card titles at `app/globals.css:12`, `app/globals.css:14`, `app/globals.css:16`, `app/globals.css:22`. This is uniform 400, not the brief's literal 700/800 example. | medium | Hierarchy through display size, restrained 500/600 weights, line length and placement. Body text remains visibly distinct from headings. |
| Italic accent word repeated in headings | **57 `<em>` call sites**. Homepage alone: `app/page.tsx:21`, `app/page.tsx:23`–`app/page.tsx:32`. Service and industry templates mechanically italicize the final title word: `app/services/[slug]/page.tsx:17`, `app/services/[slug]/page.tsx:18`, `app/industries/[slug]/page.tsx:12`. Shared FAQ/CTA: `components/ui.tsx:18`, `components/ui.tsx:22`. Complete location inventory below. | high | Remove decorative emphasis tags and the automatic last-word treatment. Use plain, specific headings. |
| Gradient text | Not found in source; no text gradient or background-clip headline implementation. | low | Keep absent. |
| Tiny uppercase label above nearly every heading | `components/ui.tsx:11`, `components/ui.tsx:14` make the pattern reusable; **58 `Label`/`SectionHeading` call sites**. `app/globals.css:4` sets `.eyebrow` to 10px uppercase; nested variants reach 6–9px. Shared nav/footer/product labels add further repetition. | high | Remove section numbers and labels when the heading already supplies the context. Reserve readable mono labels for document IDs, dates and meaningful reference numbers. |
| Main content shrinks into annotation-sized type | `app/globals.css:8` hero paragraph 14px; `app/globals.css:12` service text 12px; `app/globals.css:18` form text 10–12px; `app/globals.css:20` footer links 10px. Product text at `app/globals.css:10` reaches 6–9px; mobile overrides at `app/globals.css:31` and `app/globals.css:33` reach 5px. | high | Body 17px/1.65, readable 14–16px controls and labels. Enlarge/crop product views instead of shrinking a full application into a thumbnail. |

### Color and decoration

| Tell | Where found | Severity (high/medium/low) | Replacement planned |
| --- | --- | --- | --- |
| Purple/blue/pink gradients; indigo/violet brand palette | Not found. The current brand accent is amber at `app/globals.css:3`. | low | Keep absent; move to the approved vermilion palette. |
| Neon cyan or glowing teal | Not found. Green status colors exist in `app/globals.css:3` and `app/globals.css:10`, but are muted rather than neon. | low | Replace extra status colors with ink text, status names and the single accent where needed. |
| Pure black background, gray text, one neon accent | Not literally present: `app/globals.css:3` uses near-black `#0b0b0c`, muted text and non-neon amber. The overwhelmingly dark treatment is still contrary to Direction A and dominates the first impression. | high | Paper background, white working surfaces, ink text; dark limited to one contrast section and footer. |
| Gradient backgrounds, blobs, buttons or borders | One gradient: `.hero-glow` radial gradient at `app/globals.css:8`, rendered by `app/page.tsx:21` and `components/motion.tsx:24`. No gradient buttons/borders found. | high | Delete the glow component, pointer listener and CSS rather than make the gradient subtler. |
| Glassmorphism | `.header` uses translucent background plus `backdrop-filter:blur(18px)` at `app/globals.css:6`. No glass feature-card system found. | medium | Opaque paper header, one hairline divider. |
| Glow/shadow decoration | Dashboard and preview shadows at `app/globals.css:10`, `app/globals.css:12`; decorative concentric shadows on `.editorial-shape` at `app/globals.css:16`; menu/consent/floating-contact shadows at `app/globals.css:6`, `app/globals.css:20`. These are mostly drop shadows, not neon glows. | medium | Remove ornamental shadows and rings. Establish depth with white surfaces, spacing and hairlines. |
| Decorative noise and grids | Full-screen fractal noise `body::after`, `app/globals.css:4`; dotted `.workflow-art:before`, `app/globals.css:14`; dashboard orbits/crosses, `components/dashboard.tsx:33`, `app/globals.css:10`. | high | Delete noise, dots, orbit rings and crosses. Retain chart gridlines only if they help read actual plotted values. |
| Numerous colors chosen for mood rather than a defined system | 239 literal hex occurrences across four files, plus two functional colors and two encoded SVG colors; locations/counts below. Multiple brown, olive, rose and gray variants accumulate across sections. No evidence establishes why the old colors were chosen. | high | Replace with the approved token set, including product screens, maps, favicon, social images and print rules. Remove obsolete declarations instead of layering overrides. |

### Layout

| Tell | Where found | Severity (high/medium/low) | Replacement planned |
| --- | --- | --- | --- |
| Centered label/heading/paragraph followed by three cards everywhere | The literal centered pattern is absent; most headings are left-aligned. The repeated heading-plus-grid pattern is present: home commitments `app/page.tsx:26`, engagements `app/page.tsx:28`, insights `app/page.tsx:31`; service hub `app/services/page.tsx:7`; capability grids `app/services/[slug]/page.tsx:18`, `app/industries/[slug]/page.tsx:12`. | high | Give each section a distinct structure: indexed list, large product spread, horizontal studies, statement, timeline, photographic index, compact journal list. |
| Same rounded/glass card everywhere | No `rounded-2xl` or universal icon-box card. Similar bordered rectangular grids recur in `.engagement-grid`, `.service-hub-grid`, `.capabilities-grid`, `.related-links`, `.sample-docs` at `app/globals.css:14`, `app/globals.css:22`, `app/globals.css:24`. | medium | Replace repeated containers with tables and editorial rows. Keep a card only where it groups a discrete item; 4px corners and one border treatment. |
| Big empty hero with decorative effects | `app/page.tsx:21` forces a four-line heading and wraps a small CRM in extra labels, note, glow and orbit decoration. `app/globals.css:8` and `app/globals.css:10` define the treatment. The hero does contain a working visual; it is not empty. | high | Two-line, left-aligned headline; one sentence; two actions; large, legible product visual below. Remove margin slogans and decorative framing. |
| Repeating image/text and heading/content rows | Service template repeats `.content-split` and dark bands in `app/services/[slug]/page.tsx:18`–`app/services/[slug]/page.tsx:20`; industry template repeats the same cadence at `app/industries/[slug]/page.tsx:12`. | high | Change structure according to the question: workflow list, records table, product view, deliverables, investment notes. Share components without repeating the entire section sequence mechanically. |
| Huge stats strip with tiny labels | No agency-results strip. `.dash-stats` at `components/dashboard.tsx:21`/`app/globals.css:10` is explicitly demo data. Eight large clocks at `components/timezones.tsx:4`/`app/globals.css:24` create a similar visual effect on Company. | medium | Product figures must explain the displayed records. Compress timezone comparison into a useful table rather than a wall of large numerals. |
| Fake “Trusted by” logos | No client-logo strip or invented logo assets found. | low | Keep absent until genuine client permission and evidence exist. |
| Identical section spacing | `.section{padding-block:120px}` at `app/globals.css:4`, globally reduced to 90/75px at `app/globals.css:31` and `app/globals.css:32`. Homepage applies it almost everywhere, `app/page.tsx:23`–`app/page.tsx:32`. | high | Named spacing roles on an 8px scale: 48–64px within a topic, 112–160px between major topics, with deliberate mobile reductions. |
| Services presented as three equal cards | Already avoided on Home: indexed rows at `app/page.tsx:23` and `app/globals.css:12`. Still present on Services hub: `app/services/page.tsx:7`, `.service-hub-grid` at `app/globals.css:22`. | medium | Preserve and improve Home's rows; use grouped Build / Design / Automate lists on the hub too. |
| Work images and text stacked as repeating thumbnails | `components/content-cards.tsx:7`, `.case-cover`/`.case-screen` at `app/globals.css:12`. Home already scrolls horizontally, but images are tilted, cropped copies of one dashboard. | high | Wide study panels, approximately 60% image and 40% text. Use the appropriate workflow screen, problem, demonstrated behavior and tags. Keep concept labels. |
| Multiple closing pitches after the user reaches the form | `app/page.tsx:32` places the inquiry section immediately before another `ClosingCTA`; the reusable CTA is at `components/ui.tsx:22`. | medium | One final inquiry section. Remove the repeated closing pitch on pages where it adds no decision or information. |

### Components, motion and interaction

| Tell | Where found | Severity (high/medium/low) | Replacement planned |
| --- | --- | --- | --- |
| Emoji or icon-in-rounded-square for every feature | Not literally present. Lucide icons are mostly inline. The generic sparkles/intelligence node at `components/artwork.tsx:9` and icon-led AI feature row at `app/page.tsx:29` are formulaic. | medium | Keep small consistent line icons only where they clarify an action. Replace the generic AI diagram with a specific reviewed extraction or support handoff example. |
| Floating “New” / “AI-powered” badges | Not found. A fixed functional WhatsApp link exists in `app/layout.tsx:16`; it is not an animated promotional badge. | low | Preserve a clear WhatsApp contact route. Decide its placement by mobile usability; keep it free of decorative motion or shadow. |
| Fake dashboard with John Doe/Acme placeholders | Those placeholder names are absent. `components/dashboard.tsx:6`–`components/dashboard.tsx:8` already use believable fictional organizations and initials, with disclosures at `components/dashboard.tsx:19`, `components/dashboard.tsx:25`, `components/dashboard.tsx:26`. The problem is generic reuse, legibility and inconsistent figures. | high | Build coherent demo records with owners, dates, currencies, stages and next actions. Clearly mark the workspace as a Buildvo demo, never a real customer deployment. |
| Product numbers do not form a consistent data story | `components/dashboard.tsx:21` shows a $142,500 pipeline. Stage bars at `components/dashboard.tsx:24` total $152,000 including Won, or $136,000 excluding Won. The period button changes headline totals but leaves bars, rows and reports unchanged (`components/dashboard.tsx:20`–`components/dashboard.tsx:26`). | high | Derive totals, stage values, filters and reporting periods from one small consistent dataset. Remove decorative figures that cannot be traced to it. |
| Service mocks list marketing capabilities rather than demonstrate software | `components/service-mock.tsx:8` shows swatches; `components/service-mock.tsx:9` repeats capability titles as rows with “Connected” / “Ready for the next step.” Every Automate service gets the same diagram at `components/service-mock.tsx:7`. | high | Use five purpose-specific UI views: CRM pipeline, contacts, invoice, inventory and assistant. Include realistic empty/error/review states only where they help explain the service. |
| Fake testimonials, avatars or star ratings | No testimonial cards, star ratings or stock/AI faces. Existing avatars are clearly fictional initials in demo UI (`components/dashboard.tsx:18`, `components/dashboard.tsx:24`), which the new brief permits. | low | Keep reviews absent. Initials may remain in demos; real people and profile links require supplied evidence. |
| Three pricing tiers unrelated to the offer | No fixed-price tier table. Three engagement formats at `app/page.tsx:28` use a pricing-like equal-column composition without prices. | medium | Keep project / embedded capacity / support choices as a compact comparison list within the inquiry journey. Do not invent packages or starting prices. |
| Tech marquee used as filler | `app/page.tsx:22` repeats service names, not technology logos; `.marquee` at `app/globals.css:8` loops for 55 seconds. | medium | Delete the marquee. The service index already communicates the offer. |
| Cursor glow, looping decoration, slow reveals | Pointer-following glow at `components/motion.tsx:24`; 700ms scroll reveals at `app/globals.css:4`; 1s bar animation at `app/globals.css:10`; 500ms industry hover at `app/globals.css:14`; Lenis duration 850ms at `components/motion.tsx:18`. No parallax or text scramble found. | medium | Remove glow, marquee and animated chart entrance; use native scrolling. Keep 200–350ms once-only reveals and small hover/menu transitions, respecting reduced motion. A loading indicator is functional, not background decoration. |
| Small controls and lightly defined forms | `.header-book` minimum 40px at `app/globals.css:6`, 38px on mobile at `app/globals.css:32`; mobile WhatsApp 43px at the same line; tiny dashboard tab/period controls at `app/globals.css:10`. Forms have visible labels and inline errors already (`components/contact-form-client.tsx:30`–`components/contact-form-client.tsx:32`). | high | At least 44px target areas; 16px input text; visible full input boundaries, readable labels and accent focus rings. Preserve validation, field IDs, consent and submission behavior. |
| Hardcoded dark embedded widget | Turnstile `theme:'dark'`, `components/contact-form-client.tsx:26`. | medium | Switch the widget presentation to match the light form without altering action, hostname checks, lifecycle or token handling. |

### Copy and imagery

| Tell | Where found | Severity (high/medium/low) | Replacement planned |
| --- | --- | --- | --- |
| Banned marketing language | One visible-copy match: “end-to-end” at `data/services.ts:86`. No matches for the other banned words/phrases in application/content strings. CSS `transform` is a property, not banned prose. | medium | Replace with the actual task, e.g. “complete the pilot's main task, from account setup to the first usable result.” Recheck all visible copy after rewriting. |
| “Build the future”, “reimagined”, “made simple” headline formulas | No literal matches. Similar vague abstractions include “Ideas made tangible” (`app/case-studies/page.tsx:7`), “Think clearly. Build deliberately” (`app/insights/page.tsx:7`), and “The right shape for your next step” (`app/page.tsx:28`). | medium | Name the work or decision: “Software concepts you can inspect”, “CRM scope, costs and delivery”, “Choose a project or ongoing support.” Final wording stays subject to section review. |
| Three-fragment slogans | `data/services.ts:14` “Your pipeline. Your process. Your CRM.”; `data/site.ts:28` “Build. Show. Refine.”; home CRM heading `app/page.tsx:24`; hero reassurance `app/page.tsx:21`; workflow footnote `components/artwork.tsx:9`. | medium | Replace slogans with one complete, task-specific sentence. Preserve useful lists of actual deliverables. |
| Em-dash-heavy prose | Not widespread. Home concept introduction `app/page.tsx:25` and one validation message `lib/lead-schema.ts:11` use an em dash. Other occurrences are a reference range, blank clock values and document-title separators. | low | Rewrite the isolated prose uses where simpler punctuation reads better; do not mistake range marks or missing clock values for marketing copy. |
| Paragraphs that could describe any agency | Hero `app/page.tsx:21`; services introduction `app/services/page.tsx:7`; Company opening `app/company/page.tsx:7`; repeated generic workflow/process/investment paragraphs in `app/services/[slug]/page.tsx:18`, `app/services/[slug]/page.tsx:20`, and `app/industries/[slug]/page.tsx:12`; footer slogans `components/footer.tsx:11`. | high | Bring the already specific records, exceptions, permissions and deliverables from `data/services.ts` and `data/industries.ts` forward. Rewrite repeated template paragraphs for the relevant workflow. |
| Unsupported people, delivery or experience implications | “Senior engineers … no account managers” at `app/page.tsx:21` is not supported by named people/experience. “Works with teams in” seven countries at `data/faqs.ts:11` can imply delivered work where none was supplied. MVP 6–10 week ranges at `data/services.ts:84`, `data/services.ts:87`, `data/faqs.ts:6`, `data/faqs.ts:16`, `app/process/page.tsx:6` are qualified, but not backed by confirmed delivery evidence. | high | Use “available to work with” for target regions. Remove unconfirmed staffing claims. Publish durations and commitments only after confirmation; keep existing scope-dependent phrasing until replaced. |
| Placeholder person/contact examples in forms | `components/contact-form-client.tsx:32`: Alex Morgan, alex@company.com and a 555 number. These are field hints, not fake clients. | low | Prefer task hints or empty fields with visible labels; avoid manufactured names. Preserve the supplied Buildvo contact details. |
| Stock laptop/handshake/brain/robot imagery; fake team photos | Not found. The current site has no people photography or industry photographs, and no AI-generated raster imagery in the page components. | low | Use genuine founder/team images only when provided. Select licensed environmental photographs for industry context after approval. |
| Images unrelated to the service | `components/artwork.tsx:6` reuses architectural geometry across industries, including a common fallback for education and healthcare. `components/content-cards.tsx:7` and `app/case-studies/[slug]/page.tsx:10` reuse the same sales dashboard for real estate, hospitality and construction. | high | Real industry environments plus distinct workflow views. Restaurant: reservations/guest history. Construction: material request/approval/receipt. Property: inquiry/unit/site visit. |
| Decorative 3D blobs/abstract AI art | No 3D or robot imagery. Abstract outlined shapes appear behind journal covers at `components/content-cards.tsx:10`, styled at `app/globals.css:16`. | medium | Remove cover geometry. Use editorial typography or a meaningful document/product detail. |
| Missing real project proof | All three MDX studies explicitly declare concepts at line 20; result fields at line 13 describe proposed outputs. Disclosures are correctly visible in `app/case-studies/page.tsx:7` and `app/case-studies/[slug]/page.tsx:10`. Actual screens do not yet substantiate all the workflow descriptions. | high | Keep concepts honest and make each claimed demonstration inspectable. No invented revenue, client type presented as a customer, NDA story, quote, delivery history or outcome. |
| Images lack a production asset pipeline | UI and industry visuals are DOM/SVG; there are no `next/image` imports in app/components. `next.config.ts:7` already enables AVIF/WebP for future images. `public/social-preview.png`, `public/icon.svg:1`, and `app/og/route.tsx:5` retain old branding. | medium | Introduce local licensed photos and screenshot assets with alt text, dimensions, appropriate `sizes`, WebP/AVIF and `next/image`. Keep interactive demos semantic. Regenerate favicon/social images. Plan preoptimized image handling for the static private preview, which cannot run the Node image optimizer. |
| Extra AI promotion in the footer | `components/footer.tsx:10`, `components/footer.tsx:11` add “Ask AI about Buildvo” links before the legal footer. | medium | Remove this secondary promotional row; give the space to readable contact details, navigation and legal links. |

### Measured baseline and removal ledger

Scope: 69 source/content files under `app`, `components`, `data`, `content`, `lib`, and text/SVG files under `public`. Counts exclude dependencies, generated builds, lockfiles, QA reports and this audit. Counts are source occurrences, not rendered-instance counts. Shared templates multiply their impact across routes.

| Item | Current source count | Removed in this audit step | Planned treatment |
| --- | ---: | ---: | --- |
| Literal hex colors | 239 occurrences / 208 distinct literals | 0 | Replace obsolete literals with approved semantic tokens; retain only intentional palette definitions and matching asset-renderer values. |
| `rgb`/`rgba`/`hsl`/`hsla` colors | 2 | 0 | Replace with the defined hairline/surface system. |
| URL-encoded SVG colors | 2 | 0 | Delete the noise/dot backgrounds containing them. |
| Gradients | 1 | 0 | Delete the hero gradient and its component. |
| Backdrop blur declarations | 1 | 0 | Remove header blur. |
| Decorative emphasis tags | 57 | 0 | Rewrite headings and remove decorative italic treatment. |
| `Label` / `SectionHeading` call sites | 58 | 0 | Reduce to labels that add information. |
| Banned visible-copy matches | 1 | 0 | Rewrite `data/services.ts:86`. |
| Requested forbidden Tailwind color/gradient utilities | 0 actual utilities | 0 | Keep absent; verify class contexts, not incidental words in copy or URLs. |

A broad `from-*` / `to-*` text search also matches `purchase-to-receipt`, `project-to-invoice`, `end-to-end` and `add-ai-to-your-crm`. Those are not Tailwind utilities. Raw grep totals must not count them as color removals.

| Color source | Hex occurrences | Exact lines |
| --- | ---: | --- |
| `app/globals.css` | 228 | 3, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 27, 32, 36 |
| `components/timezones.tsx` | 3 | 5 |
| `app/og/route.tsx` | 5 | 5 |
| `public/icon.svg` | 3 | 1 |
| Functional CSS colors (additional) | 2 | `app/globals.css:3`, `app/globals.css:4` |
| Encoded SVG colors (additional) | 2 | `app/globals.css:4`, `app/globals.css:14` |

Complete decorative `<em>` location inventory:

| File | Lines | Occurrences |
| --- | --- | ---: |
| `app/page.tsx` | 21, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32 | 11 |
| `app/services/[slug]/page.tsx` | 18, 19, 20 | 9 |
| `app/industries/[slug]/page.tsx` | 12 | 6 |
| `app/company/page.tsx` | 7 | 5 |
| `app/services/page.tsx` | 7 | 4 |
| `app/process/page.tsx` | 6 | 4 |
| `components/ui.tsx` | 18, 22 | 2 |
| `app/contact/page.tsx` | 7 | 2 |
| `app/careers/page.tsx` | 5 | 2 |
| `components/service-mock.tsx` | 8 | 1 |
| `components/contact-form-client.tsx` | 32 | 1 |
| `app/terms-of-service/page.tsx` | 5 | 1 |
| `app/privacy-policy/page.tsx` | 6 | 1 |
| `app/error.tsx` | 2 | 1 |
| `app/not-found.tsx` | 3 | 1 |
| `app/industries/page.tsx` | 8 | 1 |
| `app/case-studies/page.tsx` | 7 | 1 |
| `app/contact/thank-you/page.tsx` | 6 | 1 |
| `app/insights/page.tsx` | 7 | 1 |
| `app/insights/[slug]/page.tsx` | 12 | 1 |
| `app/authors/buildvo-editorial/page.tsx` | 6 | 1 |

## 2. Chosen direction for approval: A — paper, ink and vermilion

A light editorial site with the restraint of an engineering practice. Large readable product views should carry the visual weight. Typography, record-level detail and the quality of the working examples establish credibility.

| Decision | Proposed implementation |
| --- | --- |
| Palette | Paper `#F4F3EF`, white `#FFFFFF`, ink/dark band `#14161B`, secondary `#5B5F68`, hairline `#DAD8D0`, vermilion `#E4472B`, dark-band text `#ECEAE4`. |
| Accent discipline | Vermilion is limited to primary actions, focus rings, selected markers and occasional large figures. No gradients, colored glow, tinted decorative panels or extra status hues. Target less than roughly 5% of a viewport, checked visually. |
| Heading face | **Schibsted Grotesk 600**, tracking −0.02em. Chosen over Bricolage to keep the emphasis on precision and product detail. |
| Body and UI | **Hanken Grotesk 400/500**, body 17px/1.65. Controls 14–16px; form input text 16px minimum. Reading width 65–72 characters. |
| Numbers and references | **IBM Plex Mono 500**, sparingly; tabular numerals for monetary values, quantities and dates. |
| Type hierarchy | Three main roles: display, body and label. Responsive heading levels still have appropriate relative sizes; avoid making every section a display headline. |
| Grid | 12 columns, primarily 4/8 or 5/7 splits. Hero product view can span the content width below the headline. Mobile uses a deliberate single-column flow with readable detail crops. |
| Spacing | 8px scale, 48–64px for related blocks, 112–160px between topics. Smaller proportional gaps on phones; no single padding value applied to every section. |
| Shapes | 4px controls; 4–8px discrete panels; consistent 1px hairline. No ornamental shadows or blur. |
| Motion | Once-only fade/16–24px reveal, 200–350ms; clean menu transition; arrow nudge 4px; reduced-motion path. Native scrolling. |
| Header/footer | Slim opaque header, wordmark, short-description Services mega-menu, one “Book a call” action using the existing honest contact fallback until a real calendar is supplied. Dense ink footer with readable navigation, email, phone/WhatsApp and legal links. |

### Necessary contrast adjustment

The requested `#FFFFFF` label on a `#E4472B` button has **4.01:1** contrast, below the 4.5:1 requirement for normal-sized text. `#E4472B` text on paper is **3.61:1**, also below that requirement. These are calculated from the supplied solid sRGB colors, not browser test results.

Proposed exception for approval: use **ink `#14161B` on vermilion buttons** (approximately **4.51:1**) by setting `--accent-ink` to ink. Keep small link text ink on hover, with a vermilion underline/arrow rather than making the text vermilion. Large accent numerals and visible focus rings can still use the requested accent. Secondary text on paper is approximately **5.76:1**. Dark bands use `--band-text`; do not reuse light-theme secondary text there without testing it.

This keeps one accent and the requested hues while satisfying the brief's contrast goal. Every actual state will still need browser verification.

### Proposed Home composition

| Order | Structure | Content and purpose |
| --- | --- | --- |
| 1 | Left-aligned two-line headline, one sentence, two actions; large product view below | Draft headline: **“Custom CRM. / Less copy-paste.”** Draft supporting line: “Buildvo builds software that connects leads, stock records and approvals across the spreadsheets and WhatsApp threads your team uses today.” Actions: “Discuss your project” and “Explore the CRM demo.” Confirmed contact/location details only beneath. |
| 2 | Sticky heading in 4 columns, indexed service rows in 8 | Group all services as Build / Design / Automate. Each row names a concrete workflow or deliverable. Small relevant screen preview on hover/focus; no shifting row height. |
| 3 | Horizontal wide concept studies, roughly 60/40 image/text | Real estate, restaurant and construction each get their own interface and records. Show problem and demonstrated behavior, with “Concept build” visible. No invented business results. |
| 4 | Full-width ink statement band | “When off-the-shelf software is the better choice, we say so.” Support it with the build/buy comparison and the actual scope documents. Avoid a new unverified promises strip. |
| 5 | Numbered vertical delivery timeline beside a narrow heading | Show the workflow map, written scope, working demo, migration checks and handover. Stage durations remain subject to owner confirmation rather than inventing week ranges. |
| 6 | One broad environmental photograph paired with an industry index | Use a licensed building, kitchen, site or warehouse image, matched to the selected industry. Clearly contextual photography, never implied client premises. |
| 7 | Compact journal list with dates and descriptive titles | Useful guides to scope, CRM records, software costs and AI review. Remove generic abstract cover decorations. |
| 8 | One calm inquiry section with compact questions and direct contact | Preserve the current form state machine and real contact paths. Place engagement choices here. Finish with the organized dark footer; no second closing pitch. |

No two neighboring sections above use the same structure. The hero copy is a proposed direction, to be refined in its own screenshot checkpoint rather than silently replacing the existing page now.

### Product and image plan

Build five inspectable demo views: pipeline, contacts, invoice, inventory and assistant. Use one consistent dataset per scenario, with realistic fictional company names, initials, dates and USD/INR/AED amounts where appropriate. Totals, statuses and changes must agree. Names and numbers stay explicitly illustrative. Render the important task at readable size; screenshots must come from those actual designed interfaces, not unrelated decorative compositions.

Use distinct property, restaurant and construction screens for the three existing concept routes. The construction result must visibly trace a request to its approval; the hospitality view must actually show guest/reservation records. Until real project evidence is supplied, use “demonstrates” rather than client-result language.

No generated faces, imaginary founder, fabricated reviews, fake team photos or fabricated NDA explanation. Founder presentation can be typographic; a named biography still needs a real name and confirmed details. Missing material is recorded in [NEEDS_FROM_ME.md](./NEEDS_FROM_ME.md).

Industry photos will be selected after approval from licensed sources, with the source/license retained, consistent warm grading and no staged laptop imagery. Use `next/image` with dimensions and meaningful alt text for photos/screenshots. Keep semantic HTML for interactive examples; decorative SVGs remain hidden from assistive technology. Photographs naturally contain colors beyond the UI palette; the “no stray colors” check applies to authored interface styling, not every pixel of a photograph.

## 3. Preservation and review sequence

The redesign preserves the existing route set, all 15 confirmed services, seven industries, three concept routes and six articles. Keep canonical/SEO metadata behavior, JSON-LD, sitemap, robots, inquiry validation and intent selection, consent, analytics event semantics, spam protections, database/delivery logic and the static private-preview distinction.

Visible FAQ answers and their FAQ schema must continue to come from the same data. New headings must not change slugs. If rewriting a shared description also affects metadata/schema, compare the emitted values rather than assuming the styling change is isolated. Keep the backend intact while improving form presentation and plain-language messages.

| Checkpoint | Reviewable output | Gate |
| --- | --- | --- |
| 1. Audit | This document and `NEEDS_FROM_ME.md`; documentation-only commit | **Stop here for approval.** |
| 2. Tokens | Fonts, palette, spacing, borders and removal of old visual effects; Home screenshot | Review the token-stage screenshot before broad component work. |
| 3. Shared UI | Header, footer, buttons, forms and section conventions | Small commit and focused interaction checks. |
| 4. Home | Hero first, then each major section in the order above | Screenshot after each major section; wait for feedback as requested. |
| 5. Service template | One complete service page, then all 15 pages | Review the representative page before propagation. |
| 6. Other templates | Industries, concepts, Company, Process, Insights, Contact, auxiliary/legal pages | Reviewable commits by page family. |
| 7–8. Copy and assets | Specific prose everywhere, distinct demos and approved photography | Missing factual proof remains in the needs document. |
| 9. QA | Route/metadata/schema, interactions, five viewport widths, keyboard/focus/contrast, performance and removal ledger | Report observed results, not assumed compliance. |

Prior verification records 43 sitemap pages and passing local functional checks, but performance targets were not consistently met (`VERIFICATION.md`). Those results are historical, not evidence for the future redesign. Final QA must use a production build, check 360/390/768/1024/1440px layouts and 44px targets, and measure the requested mobile scores again. A private noindex review should not be reported as having public-indexability SEO acceptance. Live form delivery and external analytics still require configured services; layout work must not imply they have been activated.

No application files, dependencies, existing contact values, runtime configuration or hosted deployment were changed in this audit step. The pre-existing `next-env.d.ts` change and generated `AGENTS.md` from the local dev server are left as found.
