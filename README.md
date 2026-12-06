# Lembis Industries — Capstone 7 handoff

## Proposal outline preserved

- **Home:** introduction and consulting services.
- **About:** background, purpose, and people-first approach.
- **Gallery:** technology-project concept examples.
- **Media:** plain-language introduction video.
- **Contact:** organization inquiry form.

The shared navigation, footer, palette, and typography remain consistent across all five pages.

## Feedback and final review

- **Professor feedback — hamburger menu:** The mobile menu is shared across all five pages. It supports opening and closing, closes on link selection or outside click, and Escape closes it and restores focus to the menu button.
- **Substitute professor's four equally weighted categories:** Functionality, navigation, engaging design, and visual appearance were used as the final site-wide review criteria.
- **Media requirement:** The student confirmed that `media/technology-introduction.mov` is their own laptop recording. English captions are supplied in `media/technology-introduction.en.vtt`; playback requires user action. Local Chromium testing did not decode the MOV, so a browser-compatible MP4 export is still needed.

## Deployment verification

- All five deployed pages return HTTP 200: `index.html`, `about.html`, `gallery.html`, `media.html`, and `contact.html`.
- All shared styles, script, gallery images, media video, and captions return HTTP 200.
- W3C NU validation returned no messages for all five local HTML documents.
- Desktop and mobile screenshots were captured for all five pages in the session artifact folder.
- The submission ZIP contains the five root HTML pages and the complete `css`, `js`, `images`, and `media` folders.
- A browser-compatible MP4 export could not be created because the Windows transcoder was denied access by the current sandbox.
- The W3C CSS validator is blocked from automated direct-input validation by a Cloudflare security challenge.