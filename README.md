# Fulfillment Armadillo — company website

Marketing site for Fulfillment Armadillo, a context compression layer that sits in
front of frontier models: it dedupes, ranks, and re-encodes prompts in-line to cut
inference cost, latency, and wasted context window.

Static HTML, CSS, and vanilla JS. No framework, no build step, no external network
requests — no CDN scripts, no webfonts, no remote images. Open `index.html` and it
works, including offline.

## Layout

```
index.html          The whole page — 12 sections, semantic landmarks
css/styles.css      Design system and every component
js/main.js          Nav, code tabs, scroll reveals, metric count-up
assets/             Logo, mark, favicon (.svg + multi-res .ico), OG card
content/SPEC.md     Build spec: design tokens + the binding class-name contract
content/copy.md     Full copy deck, every string labeled by role
```

## Running it locally

Any static file server works. For example:

```bash
python3 -m http.server 4173
# then open http://localhost:4173
```

Opening `index.html` directly over `file://` also works.

## Design notes

Stripe-inspired: angled gradient mesh backgrounds, gradient-clipped eyebrow labels,
hairline-bordered cards, one dark band to break up the page, and code panels with
window chrome.

Type is a pure system stack (SF Pro on macOS, Segoe UI on Windows) so the page has
no font dependency and no layout shift.

`content/SPEC.md` is the source of truth for the design tokens and the class-name
contract shared between the markup and the stylesheet. Read it before renaming
anything — the CSS and HTML were written against it independently.

## Accessibility and responsiveness

- Verified with no horizontal overflow at 320, 375, 768, 1280, and 1440px.
- Code tabs implement the ARIA tablist pattern, including arrow/Home/End keys.
- All motion sits behind `prefers-reduced-motion`; reveal animations never leave
  content hidden when motion is reduced.
- Visible `:focus-visible` rings throughout, plus a skip-to-content link.

## Content status

The copy is written as real positioning, but **the numbers are illustrative**. Every
statistic on the page is labeled as internal benchmark or modeled data rather than an
audited figure. Replace them with measured results before this is used commercially.

The security section is deliberately phrased as posture ("SOC 2 Type II audit in
progress"), not as completed certification. Keep it that way until an audit actually
finishes.
