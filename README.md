# TripShield Insurance

Travel insurance website for Bangladeshi travellers — an original fictional brand, built as a static HTML/CSS/JS project ready for GitHub Pages.

## Pages
- `index.html` — hero quote widget, trust stats, coverage categories, featured plans, claims steps, testimonials, FAQ teaser, newsletter
- `plans.html` — 12 plans with search, type chips, region filter, budget slider, 6 sort orders, favourites, compare up to 3
- `plan.html?id=…` — plan detail, coverage table, covered/not covered, live premium calculator
- `quote.html` — quote calculator pricing every eligible plan, 6 add-ons, promo codes (SHIELD10, FAMILY20, FIRST500, STUDENT25), 3-step buy flow (bKash/Nagad/card/cash) issuing policy references (TS-XXXXXX) with printable summary
- `claims.html` — file a claim (CL-XXXXXX) with document checklist, track claim status timeline
- `destinations.html` — 24 destinations with medical cost level, visa-insurance flags and recommended plans
- `about.html`, `contact.html`, `faq.html`
- `login.html`, `signup.html`, `forgot.html` — accounts with salted SHA-256 password hashing in the browser
- `dashboard.html` — my policies (cancel with refund estimate, renew/extend), my claims (add note, withdraw), favourites, ShieldPoints tiers, profile editing

## Plans
Essential Single Trip, Complete Single Trip, Annual Multi-Trip, Family Explorer, Student Abroad, Business Traveller, Adventure & Sports, Cruise Cover, Senior Comfort, Backpacker Long-Stay, Schengen Visa Cover, Domestic Bangladesh Trip. Premiums in BDT, priced by days, region, traveller ages, prepaid trip cost, add-ons and promo codes.

## Notes
- All data (accounts, policies, claims, favourites, messages) persists in `localStorage`; passwords are stored only as salted SHA-256 hashes and never leave the browser.
- Dark/light theme toggle, phone-responsive layout, form validation with toast notifications.
- Photographs: free-license Pexels images stored locally in `images/`; see `images/SOURCES.md`.
