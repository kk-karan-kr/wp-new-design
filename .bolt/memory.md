# Project memory

## Product intent & audience

- Agency/marketing site for a WordPress services business (websites, performance, SEO); goal is lead generation via a quote form that persists to a database.
- Client wants a distinctive, non-cookie-cutter aesthetic inspired by animejs.com — playful, demo-driven, motion-forward.
- Audience: potential clients evaluating an agency; hero must build trust fast (scores, promises, social proof) rather than just show off.

## Brand personality & voice

- Playful, confident, technically credible; motion used as proof of craft.
- Direct benefit-led copy ("Websites that convert / load instantly / rank higher / stand out").
- Concrete trust signals (numbers, promises like "2-week launches / 1-day replies / 30-day fixes") land better than abstract demo flourishes.

## Visual design & UX direction

- anime.js-inspired design language: warm cream background, huge bold black headlines, black-outlined cards with hard offset shadows, punchy orange accent (replaced earlier dark cinematic blue theme).
- Hero: typing/rotating headline, then a proof band — animated orange performance gauge (counts to 99 PageSpeed score) plus three bordered promise cards (2-week launches, 1-day replies, 30-day fixes). Fits on one screen with hierarchy: headline → CTA → proof.
- Other sections: black marquee strip with spinning asterisks, white outlined service cards with hover lift + hard shadows, scroll-drawn orange process line, counting stats, filterable portfolio, black-on-cream pricing with featured plan inverted (dark card, orange shadow).
- Preferred pattern: physics/stagger-based interactions, scroll-triggered effects; avoid tiny decorative demo widgets that read as clutter at small sizes.

## Decisions, constraints & rationale

- Rebuilt visuals entirely while preserving functionality (lead form → database, navigation, footer, mobile menu).
- All animations implemented in-house (vite-react, Tailwind, lucide-react only, per `.bolt/prompt`); no animation libraries.
- Removed the six miniature animation demos from below the hero — unreadable clutter at small size; components deleted as unused. Replaced with performance gauge + promises — proof over decoration.
- Removed the black "Trusted by" client trust bar from the hero proof band at client request; gauge + promise cards remain.
- Replaced snap-and-lock section navigation with a continuous scroll-driven motion engine after client feedback ("more flawless scrolling"):
  - Floating position eased every frame — no per-notch jumps or input lockouts; fractional mid-glide positions let sections flow past each other.
  - Soft magnetic settling to nearest section; touch drag with momentum-style easing on mobile.
  - Canvas particle background shockwave fires on section crossing.
  - Tuning knobs (settle speed, glide weight, travel speed) exposed as simple adjustments.
- Fixed a scaffolding mistake in `DraggableDemo` component; cleaned a typing-demo lint warning.

## Open questions & assumptions

- Client said the direction is close but "not perfect" — further section-level redesign and motion tuning may be requested.
- Tuning preferences (settle speed, glide weight, travel speed) not yet specified — awaiting client word.
- Possible future additions proposed but unconfirmed: click-to-spawn bouncing-ball hero playground, scroll-triggered line-drawn SVG illustrations between sections.
- Assumed the cream/black/orange palette is the committed direction (client hasn't objected).
- Gauge "99 PageSpeed score" and promise numbers are marketing claims presented as fact — client hasn't confirmed actual figures.
- Removing the trust bar removed the hero's only social proof — client may want social proof reintroduced elsewhere later.