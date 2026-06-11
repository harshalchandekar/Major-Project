-- ============================================================
-- Migration: 001_enable_rls.sql
-- Purpose:   Enable Row-Level Security on the `scans` table
--            and add per-user access policies.
--
-- Finding #2 (HIGH): Without RLS anyone with the Supabase anon key
-- (which is embedded in the frontend bundle) can read, insert, or
-- delete ALL rows in the `scans` table via the Supabase JS client.
--
-- How to apply:
--   Paste this into Supabase Dashboard → SQL Editor, or run via
--   the Supabase CLI:  supabase db push
-- ============================================================

-- 1. Enable RLS on the scans table
ALTER TABLE public.scans ENABLE ROW LEVEL SECURITY;

-- 2. SELECT: users may only read their own scans
CREATE POLICY "Users can view their own scans"
  ON public.scans
  FOR SELECT
  USING (auth.uid() = user_id);

-- 3. INSERT: users may only insert rows where user_id matches their JWT
CREATE POLICY "Users can insert their own scans"
  ON public.scans
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- 4. DELETE: users may only delete their own rows
CREATE POLICY "Users can delete their own scans"
  ON public.scans
  FOR DELETE
  USING (auth.uid() = user_id);

-- NOTE: The FastAPI backend uses the service_role key which bypasses RLS.
--       These policies protect against direct anon-key access from the browser
--       (e.g., someone opening DevTools and querying Supabase directly).

-- ============================================================
-- Storage RLS for leaf-images bucket
-- ============================================================
-- The bucket should be set to PRIVATE in the Supabase Dashboard
-- (Storage → Buckets → leaf-images → Make private).
--
-- Then add the following storage policy so each user can only
-- access files in their own subfolder (scans/<user_id>/...):

-- SELECT (download)
CREATE POLICY "Users access their own images"
  ON storage.objects
  FOR SELECT
  USING (
    bucket_id = 'leaf-images'
    AND auth.uid()::text = (storage.foldername(name))[2]
  );

-- INSERT (upload) — also enforced by the backend, this is defense-in-depth
CREATE POLICY "Users upload their own images"
  ON storage.objects
  FOR INSERT
  WITH CHECK (
    bucket_id = 'leaf-images'
    AND auth.uid()::text = (storage.foldername(name))[2]
  );

-- DELETE — also enforced by the backend
CREATE POLICY "Users delete their own images"
  ON storage.objects
  FOR DELETE
  USING (
    bucket_id = 'leaf-images'
    AND auth.uid()::text = (storage.foldername(name))[2]
  );
