# RCM Bharat — Next.js + Tailwind Homepage

Componentised version of the RCM Bharat homepage, built for the Next.js
App Router with Tailwind CSS.

## Structure

```
app/
  layout.tsx        → fonts (Spectral / IBM Plex Sans / IBM Plex Mono) + metadata
  page.tsx           → homepage: composes Hero / About / Services / CtaBand
  about/
    page.tsx           → /about route: composes AboutIntro / MissionVision /
                          CoreValues / WhyChooseUs / CtaBand
  services/
    page.tsx             → /services route: full list, links out by slug
    [slug]/
      page.tsx              → /services/[slug]: dynamic detail page,
                                statically generated for every service
  contact/
    page.tsx               → /contact route: info cards + contact form
  leadership/
    page.tsx                → /leadership route: Director's & Managing
                               Director's messages
  globals.css        → Tailwind directives + base overrides
components/
  Navbar.tsx          → sticky nav, shrinks on scroll, includes a mobile
                         menu (hamburger) so every page is reachable on
                         small screens, links work across routes
  Hero.tsx             → homepage headline + animated ECG-to-revenue-line SVG
  About.tsx            → homepage "What is RCM Bharat" teaser + steps card
  Services.tsx          → homepage accordion (9 services), each with a
                           "Learn more" link into its detail page, plus a
                           "View all services" link to /services
  ServicesList.tsx        → /services listing — each row is a Link to
                             /services/[slug]
  ServiceBanner.tsx         → detail page banner (headline/subheadline/CTA)
  ServiceWhatIsIt.tsx        → detail page "What is/are [Service]?" section
  ServiceExpertise.tsx        → detail page "Our Expertise Includes" grid
  ServiceBenefits.tsx          → detail page "Key Benefits" checklist
  ServiceFaq.tsx                 → optional FAQ accordion — renders nothing
                                    until a service has `faqs` populated
  ServiceRelated.tsx             → "Other services you might need" cross-links
  AboutIntro.tsx                   → /about hero band (intro + info chips)
  MissionVision.tsx                 → /about mission & vision cards
  CoreValues.tsx                     → /about 6-value hover-card grid
  WhyChooseUs.tsx                     → /about checklist of 6 reasons
  ContactInfo.tsx                       → /contact email/phone/location cards
  ContactForm.tsx                        → /contact form (UI only — see note)
  LeadershipMessage.tsx                   → reusable leader message card
                                             (avatar initials + signature)
  CtaBand.tsx                              → "Got any queries?" band, links
                                              to /contact (used on every page
                                              except /contact itself)
  Footer.tsx                                → footer with nav / services /
                                               contact columns, each service
                                               linked by slug
  Reveal.tsx                                  → reusable scroll-reveal wrapper
  icons.tsx                                     → hand-built line icons
lib/
  services.ts    → single source of truth for all 9 services: slug, banner
                    copy, "what is/are" heading + paragraph, expertise
                    items, benefits, and an optional faqs array. Used by
                    the homepage accordion, the /services list, and every
                    detail page. All 9 now use the exact copy supplied.
tailwind.config.ts        → color tokens, fonts, keyframes
```

### Routes

- `/` — homepage (Hero, About teaser, Services accordion, CTA)
- `/about` — full About Us page (Mission, Vision, Core Values, Why Choose Us, CTA)
- `/leadership` — Director's and Managing Director's messages
- `/services` — full services list, each row links to its detail page
- `/services/[slug]` — one page per service (banner, what-is-it, expertise,
  benefits, optional FAQs, related services, CTA)
- `/contact` — contact info cards + form

Nav links use root-relative paths (`/`, `/about`, `/leadership`, `/services`,
`/contact`) so they resolve correctly from any page. The navbar includes a
mobile hamburger menu below the `lg` breakpoint.

### Editing service content

Everything for all 9 service pages lives in **`lib/services.ts`** — edit a
service's `bannerHeadline`, `whatIsIt`, `expertise`, or `benefits` there and
it updates the homepage accordion, the `/services` list, and its detail page
in one place. All 9 services now use the real copy supplied for them. To add
FAQs to a service, add `{ q, a }` objects to its `faqs` array; the FAQ
section is hidden automatically until that array has content.

### Wiring up the contact form

`components/ContactForm.tsx` is UI-only — submitting shows a success state
but doesn't send anything anywhere. To make it functional, replace the
`handleSubmit` body with a call to a real endpoint, e.g. a Next.js API route
(`app/api/contact/route.ts`) that emails the submission or forwards it to a
CRM. The placeholder email (`hello@rcmbharat.in`) and phone
(`+91 XX XXXX XXXX`) in `ContactInfo.tsx` and `Footer.tsx` should also be
swapped for real details.

## Setup

**Option A — drop into an existing Next.js (App Router) + Tailwind project**

1. Copy `app/`, `components/`, and `tailwind.config.ts` into your project
   (merge `globals.css` and `layout.tsx` with your existing versions if you
   already have them).
2. Make sure your `tsconfig.json` has the `@/*` path alias pointing at the
   project root (see the one included here).
3. Run `npm run dev`.

**Option B — run this folder standalone**

```bash
cd frontend
npm install
npm run dev
```

Then open http://localhost:3000.

## Notes

- Fonts are loaded via `next/font/google` in `app/layout.tsx` — no manual
  `<link>` tags needed, and they're automatically self-hosted by Next.js.
- Colors, fonts, and the `rise` keyframe are defined once in
  `tailwind.config.ts` — change them there to re-theme the whole page.
- `hello@rcmbharat.in` in `CtaBand.tsx` and `Footer.tsx` is a placeholder —
  swap it for the real contact address.
- The services accordion, nav scroll-shrink, hero line animation, and
  scroll-reveal wrapper are all client components (`"use client"`); every
  other component is a server component by default.
- All animations respect `prefers-reduced-motion` via `app/globals.css`.

#Vercel Deployment 