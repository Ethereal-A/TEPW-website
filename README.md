<div align="center">
  <img src="public/images/logo-mark.png" alt="Texas Express Power Washing" width="120" />

  # Texas Express Power Washing

  **Family-owned pressure washing serving Austin, Washington &amp; Waller counties and the greater Katy area &mdash; Bellville, Sealy, Brenham, Katy, Brookshire, Fulshear, Simonton &amp; Pattison, TX**

  [txexpresspw.com](https://txexpresspw.com) &nbsp;·&nbsp; [Book Online](https://txexpresspw.setmore.com/) &nbsp;·&nbsp; 832-361-7856
</div>

---

Marketing site for Texas Express Power Washing. Single-page bento-grid layout with a
separate terms page, built to hand visitors off to Setmore for booking.

## Tech stack

| | |
|---|---|
| Build | Vite 6 |
| UI | React 19 + TypeScript |
| Styling | Tailwind CSS v4 (theme tokens in `src/index.css`) |
| Animation | Framer Motion (`motion/react`) |
| Icons | Lucide React |
| Hosting | Vercel, auto-deployed from `main` |
| Booking | Setmore |

## Run locally

**Prerequisites:** Node.js 18+

```bash
npm install
npm run dev      # dev server with hot reload
npm run build    # production build to dist/
npm run preview  # serve the production build locally
```

No environment variables or API keys are required.

## Project structure

```
public/images/          Logo, favicons, before/after photos
src/App.tsx             Layout + pathname routing ("/" and "/terms")
src/index.css           Tailwind v4 theme tokens (brand colors, fonts)
src/components/
  BookingButton.tsx     Shared CTA — exports BOOKING_URL
  Navbar2.tsx           Header: logo, service area, phone, Book Now
  HeroCard.tsx          Headline + primary CTA
  WhyChooseUsCard.tsx   Four selling points
  ProblemCard.tsx       Problem framing + algae photo
  ServicesCard.tsx      Price list (must match Setmore)
  QuoteCard.tsx         Free-quote form; opens the visitor's text/email app
  FAQCard.tsx           Common questions (keep in step with Terms.tsx)
  MobileContactBar.tsx  Call / Text / Book bar on phones
  HowItWorksCard.tsx    Three-step flow
  BeforeAfterCard.tsx   Before/after comparison
  TestimonialsCard.tsx  Customer quote
  FinalCTACard.tsx      Value props, phone, booking circle
  Footer.tsx            Links + copyright
  Terms.tsx             Terms of service (/terms)
```

## Editing common things

- **Booking URL** — `BOOKING_URL` in `src/components/BookingButton.tsx`. Change it once;
  every button across the site follows.
- **Prices** — the `services` array at the top of `src/components/ServicesCard.tsx`.
  Also update the `hasOfferCatalog` block in `index.html` so search results stay accurate.
- **Service area** — `Navbar2.tsx` (header strip), `Terms.tsx` (§9), and the
  `areaServed` list in `index.html`.
- **Brand colors / fonts** — the `@theme` block in `src/index.css`.
- **Terms** — `src/components/Terms.tsx`. Bump `LAST_UPDATED` on material changes.

## Deployment

Pushing to `main` triggers a Vercel deploy. `npm run build` must pass first.

## Image guidelines

Photos from a phone are typically 5–6 MB, which is far too heavy to ship. Resize to
~1200px on the long edge and export WebP (with a JPEG fallback) before committing —
that lands around 500 KB with no visible quality loss at display size.
