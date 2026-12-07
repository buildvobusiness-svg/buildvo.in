# Included demo websites

All three sites are implemented, rather than left as placeholders:

- `/demo/sutra/` — warm minimal, editorial serif and earthy tones.
- `/demo/noir/` — dark luxury, full-image hero and staggered project gallery.
- `/demo/kora/` — bright Scandinavian, green accents and an arched image.

Each includes a studio section, three linked project details (`project.html?project=1` through `3`), and an enquiry form that composes a message to Buildvo. No data is submitted automatically. These are clearly labelled fictional concepts, with Unsplash imagery, not client work.

Edit shared content and image URLs in `/js/config.js`. Layout and interactions live in `/demo/demo.css` and `/demo/demo.js`. To replace a demo with an independently built site, copy its files into the corresponding directory, preserving its `index.html`. Use site-root asset paths or correctly scoped relative paths. Then update the demo link and thumbnail in config. Recheck all project and enquiry links after replacement.
