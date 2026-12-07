# Noir & Oak Design Atelier

A standalone fictional interior studio demonstration. Open index.html in a browser. No build step, dependencies or backend are required.

## Design
Cinematic luxury atelier: full-screen photography, a horizontal commission gallery, bespoke craft stories and a private enquiry drawer.

## Included interactions
Six project stories with shareable hash URLs; five-photo galleries; keyboard and touch lightboxes; locally saved project favourites; three readable journal articles; validated project briefs with text-file download; optional local draft saving. All content is marked as fictional demonstration content. No message is sent and no success message claims otherwise.

## Edit
Studio content is in js/config.js. Layout is in js/main.js and styles in css/style.css. The static social-preview metadata in index.html should also be updated when rebranding. Add the final siteUrl to config after deployment. To enable a real WhatsApp handoff, add your country-code number (digits only) to the whatsapp field.

## Images
Ten distinct photos are bundled in assets/images in three responsive sizes. Source URLs are in assets/image-sources.json. The site works without remote image services. Google Fonts use system-font fallbacks when unavailable.

## Deployment
Upload this folder to any static host. For Vercel use framework Other, no build command, and the folder root as the output directory. When importing the parent repository, set Root Directory to noir-and-oak. Project links use hashes and need no rewrites. No deployment secrets are included.

## Verification
Tested in Chrome at 375px, 768px and 1440px. No horizontal page overflow or application runtime errors were found. Project dialogs, image galleries, saved lists, articles, form validation, draft clearing and brief generation were exercised. Horizontal gallery controls were checked. Functional tests use reduced-motion mode for deterministic timing.

## Privacy
No analytics or server storage. Favourites use localStorage; personal brief drafts are saved only with the Remember this draft checkbox and can be removed with Clear saved draft.
