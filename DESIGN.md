# Design

**Idea: a studio that plans its day around daylight.** Tooth colour is best judged in neutral daylight, so light is the brand's subject: in the name (lumen and dens), the photographs, the motion and the copy.

- **Mark:** two leaning panes, a patch of window light. The same angle opens photographs, sweeps across buttons and carries page changes.
- **Colour:** warm white paper, charcoal ink, muted sage, and one deep green for dark sections and primary actions. Tokens are in `src/styles/index.css`.
- **Type:** Newsreader for headings (optical sizes, near-regular weight, tight tracking) and Figtree for everything else. Newsreader is trimmed to Latin and the weights in use.
- **Layout:** 12 columns, square corners, hairlines before boxes, no shadows and no card grids. Each treatment and dentist has its own placement.
- **Signature:** the shade study on the homepage shows one photograph under three lights.
- **Photography:** quiet rooms, window light and faces. Clinical images are slightly desaturated so that different photographers sit together.

## Motion

- Headings rise word by word once. Photographs open along the slanted edge once.
- GSAP ScrollTrigger drives only the scroll-linked parallax, and loads after the page is usable.
- Page changes use the View Transitions API, with instant navigation where it is missing.
- With reduced motion, everything is simply present. Without JavaScript, all page content is still readable.

## Honesty rules

- No invented qualifications, awards, patient numbers or results.
- The gallery shows no before-and-after pairs, and says why.
- Testimonials are labelled as written for the concept, and no photographed person is given one.
- Treatment pages include a "when we might suggest waiting" section and promise no outcome.
