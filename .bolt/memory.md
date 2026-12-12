# Project memory

## Product intent & audience

- Existing spiritual/astrology-themed website (dark purple cosmic theme) being incrementally updated, not rebuilt.
- Audience: clients seeking premium astrology/spiritual services in the United Kingdom.

## Brand personality & voice

- Premium, mystical, trustworthy; gold styling on dark purple cosmic background.
- Sample feedback must read as authentic, positive, 3–4 sentences, and be clearly labelled as sample so visitors are not misled.

## Visual design & UX direction

- Hero: rotating 3D zodiac wheel effect; user-supplied spiritual image still pending (substitute in use).
- Reviews: floating layout with blurred stock portraits; 15 clearly labelled sample entries (13 five-star, 2 four-star → 9.7/10) with a visible "Sample" badge on each; no "sample review" disclaimer text blocks or "Share Your Experience" section.
- Header contact cluster: Contact Us button + WhatsApp icon + phone/call icon (contact details intentionally unconnected).
- Footer: Quick Links "Locations" opens a smooth dropdown (desktop + mobile), no separate Locations page; YouTube icon removed; copyright shows automatic current year.
- Address/map surfaces show "United Kingdom" generally; no street address or coordinates.
- Preserve existing typography, animations, spacing, and responsive behavior across desktop/tablet/mobile.

## Decisions, constraints & rationale

- Client reversed earlier "no sample reviews" stance: sample reviews now allowed but must look real, be short (3–4 sentences), positive, and visibly marked as samples.
- Reviews stored in database with sample-status metadata and portrait image URLs; rating calculated from sample ratings (9.7/10 shown).
- Contact buttons wired with icon components (`WhatsAppIcon.tsx`); no invented numbers/emails.
- Archive had missing native build deps (Rollup) and stripped exec bits; repaired dependencies without app-code changes.

## Open questions & assumptions

- Client to supply the hero image (original not present in project).
- Client to add real WhatsApp number, phone, and email later.
- Real approved reviews to eventually replace the labelled samples.
- Confirm UK-only general map is acceptable vs. a specific address later.