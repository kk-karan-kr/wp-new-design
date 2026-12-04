# Project memory

## Product intent & audience

- Agency/marketing site for a WordPress services business (websites, performance, SEO); goal is lead generation via a quote form that persists to a database.
- Client wants a distinctive, non-cookie-cutter aesthetic inspired by animejs.com — playful, demo-driven, motion-forward.

## Brand personality & voice

- Playful, confident, technically credible; motion used as proof of craft ("demos as portfolio").
- Direct benefit-led copy ("Websites that convert / load instantly / rank higher / stand out").

## Visual design & UX direction

- anime.js-inspired design language: warm cream background, huge bold black headlines, black-outlined cards with hard offset shadows, punchy orange accent (replaced earlier dark cinematic blue theme).
- Hero features a typing/rotating headline plus a grid of six self-running animation demos: squash-and-stretch bouncing ball, staggered bar timeline, dot-matrix pulse wave, looping radar, typing terminal showing a speed score, cursor-following springy ball.
- Other sections: black marquee strip with spinning asterisks, white outlined service cards with hover lift + hard shadows, scroll-drawn orange process line (SVG line draw on scroll), counting stats, filterable portfolio, black-on-cream pricing with featured plan inverted (dark card, orange shadow).
- Interactions are physics/stagger-based; scroll-triggered effects and looping demos are a preferred pattern.
- Responsive behavior maintained: working mobile menu, all links, footer intact.

## Decisions, constraints & rationale

- Rebuilt visuals entirely while preserving functionality (lead form → database, navigation, footer).
- Implemented custom animations in-house (vite-react, Tailwind, lucide-react only, per `.bolt/prompt`) rather than adding animation libraries.
- Fixed a scaffolding mistake in `DraggableDemo` component; typing demo had a lint warning that was cleaned up.
- Replaced snap-and-lock section navigation with a continuous scroll-driven motion engine after client feedback ("sections need rebuild, more flawless scrolling"):
  - Every scroll input moves a floating position proportionally; eased every animation frame — no per-notch jumps, no input lockouts.
  - Outgoing sections scale down/fade and incoming reverse; fractional mid-glide positions make sections flow past each other.
  - Soft magnetic settling to the nearest section on stop; touch drag with momentum-style easing on mobile.
  - Canvas particle background shockwave still fires on section crossing; content, lead form, navigation unchanged.
  - Tuning knobs (settle speed, glide weight, travel speed) exposed as simple adjustments.

## Open questions & assumptions

- Client said the direction is close but "not perfect" and sections need rebuilding — further section-level redesign and motion tuning may be requested.
- Tuning preferences (settle speed, glide weight, travel speed) not yet specified — awaiting client word.
- Client may want the anime.js resemblance pushed further: proposed options include a click-to-spawn bouncing-ball hero playground and scroll-triggered line-drawn SVG illustrations between sections (not yet requested/confirmed).
- Assumed the cream/black/orange palette is the new committed direction (client hasn't objected).