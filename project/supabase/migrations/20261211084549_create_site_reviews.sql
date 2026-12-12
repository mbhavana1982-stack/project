/*
# Create site_reviews table for Psychic Veera testimonials

1. New Tables
- `site_reviews`
  - `id` (uuid, primary key)
  - `display_name` (text, not null) — customer name or approved anonymous label
  - `rating` (integer, 1-5, not null)
  - `content` (text, not null) — review text
  - `review_date` (date, nullable) — optional date of the experience
  - `is_approved` (boolean, default false) — only approved reviews are shown publicly
  - `created_at` (timestamptz, default now)

2. Security
- Enable RLS on `site_reviews`.
- Public (anon + authenticated) may READ only approved reviews.
- Public may SUBMIT a new review (pending approval); ratings and status fields are protected by column-level grants so visitors cannot forge ratings or self-approve.
- No UPDATE or DELETE for the public; the owner edits records in the database directly.

3. Notes
- Single-tenant, no sign-in. The site owner adds/edits/removes approved reviews by flipping `is_approved` in the database.
- Submissions land as unapproved placeholders and never display until approved.
*/

CREATE TABLE IF NOT EXISTS site_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  display_name text NOT NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  content text NOT NULL,
  review_date date,
  is_approved boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE site_reviews ENABLE ROW LEVEL SECURITY;

GRANT SELECT (id, display_name, rating, content, review_date, is_approved, created_at) ON site_reviews TO anon, authenticated;
GRANT INSERT (display_name, content, review_date) ON site_reviews TO anon, authenticated;

DROP POLICY IF EXISTS "public_read_approved_reviews" ON site_reviews;
CREATE POLICY "public_read_approved_reviews"
ON site_reviews FOR SELECT
TO anon, authenticated
USING (is_approved = true);

DROP POLICY IF EXISTS "public_submit_review" ON site_reviews;
CREATE POLICY "public_submit_review"
ON site_reviews FOR INSERT
TO anon, authenticated
WITH CHECK (true);
