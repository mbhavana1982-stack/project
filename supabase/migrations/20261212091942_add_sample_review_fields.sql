/*
# Add sample review metadata and portrait URLs

1. Modified Tables
- `site_reviews`
  - `is_sample` (boolean, not null, default false) — identifies demonstration feedback that must remain visibly labelled.
  - `avatar_url` (text, nullable) — optional portrait URL used for a blurred sample or approved client profile image.

2. Security
- Preserve the existing row-level security rules that only expose approved reviews.
- Grant public read access to the two new display-only columns so the review page can render approved entries.
- No public write access is added for either field, preventing visitors from changing approval or sample status.

3. Important Notes
- Existing reviews remain non-sample unless explicitly marked otherwise.
- Sample content is stored separately from genuine feedback through `is_sample` and must be labelled in the interface.
*/

ALTER TABLE public.site_reviews
  ADD COLUMN IF NOT EXISTS is_sample boolean NOT NULL DEFAULT false;

ALTER TABLE public.site_reviews
  ADD COLUMN IF NOT EXISTS avatar_url text;

GRANT SELECT (is_sample, avatar_url) ON public.site_reviews TO anon, authenticated;