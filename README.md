# Tonton Shawarma — Frontend Demo

A modern, mobile-first marketing & ordering demo for **Tonton Shawarma**, a late-night shawarma spot in Ifrane, Morocco.

Built with **React + Vite + Tailwind CSS**. No backend — everything is mocked client-side so you can demo it as a stakeholder showcase or use it as a starting point for a real site.

## Highlights

- **Late-night identity** — dark, warm, flame-colored UI tuned for a 2 AM craving.
- **Filterable menu** — categories, search, badges (spicy / veggie / late-night / kids).
- **Quick ordering flow** — Takeaway / Dine-in / Delivery selector + sticky cart drawer + mock checkout.
- **Table reservation form** — date, time, guests, notes.
- **Instagram feed mock** — links out to [@tontonfood_ifrane](https://www.instagram.com/tontonfood_ifrane/) to drive followers.
- **5-star reviews** — testimonial wall reflecting Tonton’s 4.7 ★ Google rating.
- **Contact & map** — embedded Google Maps for Ifrane 53000, hours, phone, email, accessibility info.
- **Mobile-first** — built and tested on small viewports first.

## Tech stack

- React 18 (functional components + hooks)
- Vite 5
- Tailwind CSS 3.4
- `lucide-react` icons
- A small `CartContext` for state — no Redux, no backend.

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (default `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  App.jsx               # Page composition
  main.jsx              # React bootstrap
  index.css             # Tailwind layers + design tokens
  context/
    CartContext.jsx     # Cart state, order type, totals
  components/
    Header.jsx          # Sticky nav + mobile menu + cart button
    Hero.jsx            # Brand, CTAs, late-night messaging
    LateNight.jsx       # Late-night specials feature section
    MenuSection.jsx     # Filterable menu w/ search & categories
    MenuItemCard.jsx    # Single menu item card
    OrderingFlow.jsx    # Order method selector + steps + checkout form
    Reservation.jsx     # Date/time/guests reservation form
    Reviews.jsx         # 5-star testimonial wall
    SocialFeed.jsx      # Instagram-style grid linking to @tontonfood_ifrane
    Contact.jsx         # Address, map, hours, phone, accessibility
    Footer.jsx          # Final nav, social, hours, payment info
    CartDrawer.jsx      # Slide-in cart drawer with checkout
    Logo.jsx            # SVG mark
  data/
    menu.js             # Mock menu items
    reviews.js          # Mock testimonials
    instagramPosts.js   # Mock IG posts
```

## Notes

- Pricing is in **MAD (Moroccan Dirham)**. The brand operates cash-only.
- All forms are mocked: submitting shows a confirmation but doesn't hit a server.
- Photos use Unsplash placeholders; swap them for real Tonton photography before launch.
- Replace the mocked Instagram grid with the real [Instagram Graph API](https://developers.facebook.com/docs/instagram-basic-display-api) feed when going live.

## License

Made for the Tonton Shawarma team — feel free to adapt.
