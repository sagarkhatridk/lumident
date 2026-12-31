# LUMIDENT

Frontend demonstration website for a fictional premium dental studio, made as an ActoElevate portfolio concept. The clinic, people, address, phone numbers and testimonials are invented. No form submits or stores anything.

## Run it

Needs Node 20 or newer.

```bash
npm install
npm run dev        # development server
npm run build      # production build in dist/, one prerendered HTML file per page
npm run preview    # serves dist/
```

Set `BASE_PATH=/some-path/` when building for a sub-folder. The default is the domain root.

## Checks

Start `npm run preview -- --port 4180` first, then:

| Command | What it covers |
|---|---|
| `npm run qa` | 17 routes at 1440, 1024, 768, 390 and 360 px: overflow, console errors, broken images, headings, tap targets. Writes `screenshots/`. |
| `npm run qa:flow` | Booking (mouse, phone, keyboard), contact, WhatsApp, menu, history, links, reveals, lightbox, no-JavaScript content |
| `npm run qa:a11y` | axe, WCAG 2.2 A and AA, on every page type |

The scripts need Playwright's Chromium: `npx playwright install chromium`.

## Where things are

| Path | Contents |
|---|---|
| `src/data/site.js` | Name, address, hours, phone, WhatsApp number, site URL, `demo` switch |
| `src/data/treatments.js` | All treatment pages |
| `src/data/content.js` | Dentists, process steps, FAQs, sample testimonials, gallery |
| `src/lib/meta.js` | Page titles and descriptions |
| `src/styles/index.css` | Design tokens, buttons, fields, motion |
| `scripts/photos.json` | Photo sources and credits; `npm run images` downloads and resizes them |
| `scripts/postbuild.mjs` | Prerendering, Open Graph tags, sitemap, robots, 404 page |

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main` or `master`. It has no effect until the project is pushed to a GitHub repo with Pages set to "GitHub Actions". Full steps, including the subdomain, are in `actoelevate-playbook/deploy.md`.

## Turning the demo into a real site

- **Contact details:** replace everything in `site.js`. Setting `demo: false` makes the WhatsApp button open a real chat.
- **Forms:** connect `submit` in `src/pages/Book.jsx` and `src/pages/Contact.jsx` to a service, then remove the demonstration notices. Patient data brings privacy duties, so plan that first.
- **Content:** replace the fictional profiles and sample testimonials, and have a clinician review the treatment pages.
- **URL:** `site.url` is set to `https://lumident.actoelevate.com`, which is assumed and not live. Canonical links, the sitemap and social images use it.

See also [DESIGN.md](DESIGN.md), [CREDITS.md](CREDITS.md) and [REPORT.md](REPORT.md).
