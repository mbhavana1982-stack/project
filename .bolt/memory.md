# Project memory

## Product intent & audience

- Existing spiritual/astrology-themed website (dark purple cosmic theme) being incrementally updated, not rebuilt.
- Audience: clients seeking premium astrology/spiritual services in the United Kingdom.
- Client wants honest content only: no invented reviews, contact details, addresses, or map coordinates.

## Brand personality & voice

- Premium, mystical, trustworthy; gold styling on dark purple cosmic background.
- Avoid placeholder/fake content — truthful states preferred (e.g., no reviews shown rather than sample ones).

## Visual design & UX direction

- Hero: user-supplied spiritual image (image was unavailable in project; compatible substitute used — ask user to re-supply) with rotating 3D zodiac wheel effect.
- Reviews: floating layout with blurred client profile images; up to 15 reviews; star display adapted to a 10-scale presentation; no "sample reviews" disclaimers or "Share Your Experience" section.
- Header contact cluster: Contact Us button + recognizable WhatsApp icon + phone/call icon (details intentionally left unconnected for client to add later).
- Footer: Quick Links "Locations" opens a smooth dropdown (desktop + mobile), no separate Locations page; YouTube icon removed without leaving empty space; copyright notice at bottom with automatic current year.
- Address/map surfaces show "United Kingdom" generally; no specific street address or coordinates.
- Preserve existing typography, animations, spacing, and responsive behavior across desktop/tablet/mobile.

## Decisions, constraints & rationale

- Review rating is driven from database; no approved reviews exist yet, so the requested 9.7/10 could not be truthfully displayed — awaiting client data.
- Sample review text and illustration disclaimers removed per request; ReviewsPage shows only approved database entries.
- Contact buttons wired with icon components (`WhatsAppIcon.tsx`) but no numbers/emails invented.
- Archive had missing native build deps (Rollup) and stripped exec bits; repaired dependencies without app-code changes.

## Open questions & assumptions

- Client to supply the hero image (original not present in project).
- Client to add real WhatsApp number, phone, and email later.
- Client to supply genuine approved reviews to populate the reviews section.
- Confirm UK-only general map is acceptable vs. providing a specific address later.