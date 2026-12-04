/*
# Create wp_leads table for the WordPress service page contact form

1. Purpose
- Stores inquiries ("leads") submitted through the "Start a Project" quote form
  on the new WordPress development service page.

2. New Tables
- wp_leads
  - id (uuid, primary key, auto-generated)
  - name (text, not null) - visitor name
  - email (text, not null) - reply-to address
  - website (text, nullable) - visitor current site, optional
  - budget (text, nullable) - selected budget range
  - message (text, nullable) - project description
  - created_at (timestamptz, default now)

3. Security
- Enable RLS on wp_leads.
- This page has no sign-in. Visitors are anonymous, so the ONLY operation the
  app needs is: anyone can INSERT a lead. Nobody should be able to read,
  change or delete leads through the public site (lead data is private to the
  agency, viewed via the Supabase dashboard).
- Policies:
  - INSERT: allowed for anon + authenticated (submitting the form), with
    length limits on every field.
  - SELECT / UPDATE / DELETE: no policies at all, so these are denied to the
    public even though INSERT is open.
- Grants: INSERT only, to anon + authenticated, on the needed columns.
  service_role keeps SELECT for internal tooling.

4. Notes
- No auth is added; the page is fully public.
- Rate-limit / spam protection can be layered on later (e.g. edge function).
*/
CREATE TABLE IF NOT EXISTS wp_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  website text,
  budget text,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE wp_leads ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public can submit leads" ON wp_leads;
CREATE POLICY "public can submit leads"
ON wp_leads FOR INSERT
TO anon, authenticated
WITH CHECK (
  name IS NOT NULL
  AND email IS NOT NULL
  AND char_length(name) <= 120
  AND char_length(email) <= 200
  AND (website IS NULL OR char_length(website) <= 300)
  AND (budget IS NULL OR char_length(budget) <= 60)
  AND (message IS NULL OR char_length(message) <= 5000)
);

GRANT INSERT (name, email, website, budget, message) ON wp_leads TO anon, authenticated;
GRANT SELECT ON wp_leads TO service_role;