# Fulfillment Armadillo — Build Spec (shared contract)

Single-page marketing site, static HTML/CSS/JS. No frameworks, no build step,
no external network requests (no CDN fonts, no remote images). Everything local.

> **Amendment:** section 3 (trusted-by logo strip) was removed after the first build —
> its customer names were invented, which reads as fabricated social proof. Section
> numbering is otherwise unchanged, so the table below skips from 2 to 4.

## The company

**Fulfillment Armadillo** sells a lightweight AI layer that sits *in front of*
large frontier models. It compresses context — dedupes, summarizes, ranks, and
re-encodes the payload — so the heavyweight model receives a much smaller,
denser prompt. Result: less compute burned, more room left in the context
window for what actually matters, lower cost, lower latency.

Positioning words: **context compression**, **inference efficiency**, **the
layer before the model**, **shrink the prompt, keep the meaning**.

Brand personality: technical, precise, confident, quietly witty. Not hypey.
Engineers are the buyer. The armadillo is armor + compact shell — it curls up,
it packs down. Lean on that lightly; do not overdo the animal puns.

## Design language (Stripe-inspired, not a clone)

- Generous whitespace, wide max-width (1180px), tight vertical rhythm inside blocks.
- Angled gradient mesh canvases as section backgrounds (skewed, clipped).
- Crisp type hierarchy, tight letter-spacing on headings.
- Small uppercase "eyebrow" labels above section headings.
- Cards with 1px hairline borders + very soft shadows, not heavy.
- One dark section band to break the page up.
- Code panels with a window chrome (three dots + tab row).
- Everything responsive down to 375px. No horizontal page scroll, ever.

## Design tokens (CSS custom properties on :root)

```
--ink:        #071A33   /* primary text, dark surfaces */
--ink-2:      #14304F   /* secondary dark */
--slate:      #45566B   /* body copy */
--slate-2:    #6B7C93   /* muted copy */
--line:       #E3E9F0   /* hairline borders */
--bg:         #FFFFFF
--bg-soft:    #F6F9FC   /* alternating section bg */
--amber:      #FF8A3D   /* brand primary accent */
--violet:     #7C5CFF   /* gradient partner */
--teal:       #17C6C0   /* gradient partner */
--radius:     10px
--radius-lg:  16px
--maxw:       1180px
```

Gradient mesh recipe: layered `radial-gradient`s in amber / violet / teal at low
opacity over white or over --ink, on a skewed pseudo-element.

Type: system stack only —
`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`
Mono: `ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace`

## Page structure — section IDs and class names (BINDING CONTRACT)

Both the CSS and the HTML must use exactly these names.

| # | Section | id | Key classes |
|---|---------|----|-------------|
| 1 | Sticky nav | — | `.nav`, `.nav__inner`, `.nav__brand`, `.nav__links`, `.nav__link`, `.nav__actions`, `.nav__toggle`, `.nav__mobile` |
| 2 | Hero | `#hero` | `.hero`, `.hero__mesh`, `.hero__inner`, `.hero__copy`, `.eyebrow`, `.hero__title`, `.hero__sub`, `.hero__actions`, `.hero__panel` |
| 4 | The problem | `#problem` | `.problem`, `.problem__grid`, `.stat`, `.stat__num`, `.stat__label` |
| 5 | Product / features | `#product` | `.product`, `.feature-grid`, `.feature`, `.feature__icon`, `.feature__title`, `.feature__body` |
| 6 | How it works | `#how` | `.how`, `.how__steps`, `.step`, `.step__num`, `.step__title`, `.step__body`, `.how__visual` |
| 7 | Metrics band (DARK) | `#metrics` | `.metrics`, `.metrics__mesh`, `.metrics__grid`, `.metric`, `.metric__num`, `.metric__label` |
| 8 | Integrate / code tabs | `#integrate` | `.integrate`, `.codepanel`, `.codepanel__chrome`, `.codepanel__dots`, `.codepanel__tabs`, `.codetab`, `.codetab--active`, `.codepanel__body`, `.codeblock`, `.codeblock--active` |
| 9 | Use cases | `#usecases` | `.usecases`, `.usecase-grid`, `.usecase`, `.usecase__title` |
| 10 | Pricing | `#pricing` | `.pricing`, `.tier-grid`, `.tier`, `.tier--featured`, `.tier__name`, `.tier__price`, `.tier__list`, `.tier__cta` |
| 11 | Security strip | `#security` | `.security`, `.security__grid`, `.badge` |
| 12 | Final CTA | `#cta` | `.cta`, `.cta__mesh`, `.cta__inner` |
| 13 | Footer | — | `.footer`, `.footer__grid`, `.footer__col`, `.footer__head`, `.footer__link`, `.footer__base` |

Shared utilities: `.wrap` (max-width + padding), `.btn`, `.btn--primary`,
`.btn--ghost`, `.btn--dark`, `.section`, `.section__head`, `.section__title`,
`.section__sub`, `.arrow-link`, `.reveal` (scroll-in animation hook).

## Interaction (js/main.js — I will write this)

- Sticky nav gains `.nav--scrolled` past 24px.
- Mobile hamburger toggles `.nav--open`.
- Code tabs swap `.codetab--active` / `.codeblock--active`.
- `IntersectionObserver` adds `.is-visible` to `.reveal` elements.
- Metric numbers count up once on first view.
- All must respect `prefers-reduced-motion: reduce`.

## Accessibility

WCAG AA contrast on all text. Visible `:focus-visible` rings. Semantic landmarks.
`aria-selected` on code tabs. Alt text on the logo. Skip-to-content link.
