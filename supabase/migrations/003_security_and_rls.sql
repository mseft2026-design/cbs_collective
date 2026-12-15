-- CBS CUSAT — Migration 003: Security Hardening & Private CV Bucket
-- Run this in the Supabase SQL Editor

-- 1. Ensure RLS is enabled on all public tables
alter table if exists public.students enable row level security;
alter table if exists public.site_content enable row level security;
alter table if exists public.site_settings enable row level security;

-- 2. Make student-cvs bucket private so CVs are served only via short-lived signed URLs
update storage.buckets
set public = false
where id = 'student-cvs';

-- 3. Remove public read policy on student-cvs if present
drop policy if exists "Public read student CVs" on storage.objects;

-- 4. Ensure anonymous / non-admin writes are blocked on storage.objects
drop policy if exists "Admin upload student photos" on storage.objects;
create policy "Admin upload student photos"
  on storage.objects for insert
  with check (
    bucket_id = 'student-photos'
    and coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false)
  );

drop policy if exists "Admin update student photos" on storage.objects;
create policy "Admin update student photos"
  on storage.objects for update
  using (
    bucket_id = 'student-photos'
    and coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false)
  );

drop policy if exists "Admin delete student photos" on storage.objects;
create policy "Admin delete student photos"
  on storage.objects for delete
  using (
    bucket_id = 'student-photos'
    and coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false)
  );

drop policy if exists "Admin upload student CVs" on storage.objects;
create policy "Admin upload student CVs"
  on storage.objects for insert
  with check (
    bucket_id = 'student-cvs'
    and coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false)
  );

drop policy if exists "Admin update student CVs" on storage.objects;
create policy "Admin update student CVs"
  on storage.objects for update
  using (
    bucket_id = 'student-cvs'
    and coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false)
  );

drop policy if exists "Admin delete student CVs" on storage.objects;
create policy "Admin delete student CVs"
  on storage.objects for delete
  using (
    bucket_id = 'student-cvs'
    and coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false)
  );

-- 5. Optional student profile fields (summary, interested_in)
alter table if exists public.students
  add column if not exists summary text,
  add column if not exists interested_in text;
