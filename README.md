# Buildvo

A buildless, mobile-first portfolio website service landing page, plus three complete concept websites. Plain HTML, CSS and JavaScript. No framework, build step, or server database.

## Preview

Serve this folder with any static HTTP server (for example VS Code Live Server, or `npx serve .`). Open its localhost URL. Use HTTP rather than opening `index.html` directly because asset paths start at `/`.

## Edit the site

`js/config.js` contains the WhatsApp number and default message, contact email, Instagram handle, hero copy, image URLs, three demo entries, project names, pricing, deliverables, process, promises and FAQ. Section labels and form labels are in `index.html`; demo layout copy is in `demo/demo.js`. CSS is in `css/style.css` and `demo/demo.css`.

Before launch:

1. Replace `WHATSAPP_NUMBER` with your real international WhatsApp number, digits only (country code included, no `+`). Buttons deliberately show a notice until the number is configured.
2. Replace `hello@example.com` with your contact email and fill in the Instagram handle. Placeholder social links are hidden.
3. Confirm pricing, scope, taxes, turnaround and reply commitments. Prices are editable defaults, not a payment checkout.
4. Review and complete `privacy.html` and `terms.html`, especially the marked refund policy. Do this before running ads or accepting payment.
5. Verify all image rights and swap concept images for your own project images when making a real studio website.
6. Export `assets/og-image.svg` to a 1200 × 630 PNG and update the Open Graph image URL in `index.html` for broad social preview compatibility.
7. Check the canonical URL, sitemap and domain settings if using a domain other than `buildvo.in`.

The enquiry form opens WhatsApp with name, city, optional Instagram handle and message. Visitors must press Send themselves. No form service, storage or email delivery is configured. Demo forms contact Buildvo, not a fictional studio.

## Meta Pixel

Find the marked `META PIXEL PLACEHOLDER` comment in the `<head>` of `index.html`. Insert your approved base code, with consent controls appropriate to your actual setup. Update the privacy policy when enabling it. `js/main.js` calls `fbq('track', 'Lead')` when a valid WhatsApp link is clicked or enquiry form is submitted. This tracks a click/open action, not a confirmed message. Missing or failing `fbq` cannot block the enquiry. No Pixel or analytics is enabled by default.

## Demo websites

Open `/demo/sutra/`, `/demo/noir/` and `/demo/kora/`. Each has three project detail views, a gallery, studio information and a working WhatsApp compose flow once your number is configured. See `demo/README.md` for editing or replacing them. The demos use `noindex,follow` so fictional project content is not promoted as real client work. Thumbnail SVGs are self-contained previews and may be replaced with screenshots; update `thumbnail` in config.

## Netlify

Deploy this folder with Netlify Drop, or connect a repository with no build command and publish directory `.`. `netlify.toml` and `_headers` supply cache/security headers, pretty URLs and a custom 404. Add `buildvo.in` in domain management and apply Netlify's DNS instructions. Hosting publication and domain setup are not performed by this project itself.

## Accessibility and performance

Keyboard-native disclosure FAQs, labelled fields, visible focus, skip links, reduced-motion support and a pause control for the animated phone preview are included. A sticky mobile WhatsApp button appears only after the hero and accounts for safe-area padding. Images have dimensions; below-the-fold imagery is lazy-loaded. GSAP/ScrollTrigger and fonts load from external CDNs, with usable system-font and no-animation fallbacks. External images and CDNs require a connection.

Validate at 360, 390, 768 and 1440px, including every demo and project page. Check all CTAs with a real configured number before launching. A Lighthouse mobile score of 90+ is a target, not a guaranteed or certified result.
