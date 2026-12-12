# Project memory

## Product intent & audience

- "Psychic Veera" — psychic/spiritual services business website; client-facing marketing + lead generation.
- Audience: people seeking psychic readings; primary conversion path is a consultation booking ("Book a Consultation"), with phone/WhatsApp contact emphasized.

## Brand personality & voice

- Mystical, premium, cinematic; luxury tone rather than casual or playful.

## Visual design & UX direction

- Palette: midnight-navy backgrounds with golden accents (gold CTA buttons, golden zodiac wheel motif).
- Homepage hero: rotating golden zodiac wheel, floating stars, scroll indicator — cinematic and atmospheric.
- Sticky header with WhatsApp/phone icons + golden "Book a Consultation" button.
- Floating contact buttons: WhatsApp bottom-right; call button flush against the left screen edge (rounded edge facing inward) — user explicitly wanted it pushed as far left as possible; established pattern for any future floating buttons.
- Services presented as a grid of 21 services, each with unique image and a "Read More" detail page.
- Client Reviews page: carousel of review cards with blurred profile-picture avatars, star ratings, names, dates; 10 sample reviews (avg ~4.7/5) flagged as samples, plus editable placeholder labels and a "Share Your Experience" form (submissions stored pending approval). Rating summary computes average across displayed reviews.
- Contact page: luxury two-column layout (contact details + enquiry form); form validates name, phone, service choice, message, then opens WhatsApp with pre-filled message.
- Footer with fully functional links.
- Legal pages: Privacy Policy, Terms and Conditions, Disclaimer (avoid empty heading elements).

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind CSS, lucide-react icons; `@/` path alias for imports.
- App entry routes to all pages (Home, About Us, Our Services, Why Choose Us, Client Reviews, Contact, 21 service pages, 3 legal pages).
- Contact form submits via WhatsApp deep link rather than backend email.
- Fixed a Reviews page crash: review data was read before async loading completed; since Reviews renders inside the main app layout, the crash hid the page and the floating WhatsApp button. Guard against reading review data before load completes in any review-related rendering.
- Review submissions persisted to a database with an approval step before public display; real approved reviews will sit alongside sample entries until samples are removed.
- Added favicon, page title, sitemap.xml, robots.txt for SEO basics.
- Preserve all existing features when making changes; do not redesign established pages.

## Open questions & assumptions

- Single-page preview renders homepage directly; assume client-side navigation works fully on publish — worth verifying after deployment.
- Review approval workflow details (who approves, where) not yet confirmed.
- Sample review entries and their blurred avatars are temporary; awaiting real client-supplied reviews and portrait images.
- Preferred sources for replacing sample reviews/images not yet specified.