-- supabase/migrations/20260415000000_saved_properties.sql
--
-- Saved Properties shortlist (docs/saved-properties/feature-brief.md).
-- Plain-language notes: docs/saved-properties/data-model.md
--
-- Status: APPLIED to the existing Supabase project in the SQL Editor (no CLI), 2026-11-30,
-- after human review. Verified: table exists with RLS on, 4 policies all
-- (user_id = auth.uid()), 0 rows. Contains no keys, URLs, or passwords.
--
-- Adds ONLY the shortlist table. It does not create or alter public.properties,
-- public.property_listings, pgvector, any embedding column, or match_properties.
-- property_id points at the EXISTING public.properties table, the listings investors
-- search (supabase/migrations/20250315000000_enable_pgvector_properties.sql).
--
-- Access summary:
--   - A signed-in user can SELECT / INSERT / UPDATE / DELETE only their own rows
--     (user_id = auth.uid()).
--   - Logged-out (anon) requests get nothing: privileges revoked and no policy targets anon.
--   - The service role bypasses RLS; the shortlist must never be read or written with it.

-- ---------------------------------------------------------------------------
-- Table: one row = one signed-in user saved one property.
-- ---------------------------------------------------------------------------
create table if not exists public.saved_properties (
  id uuid primary key default gen_random_uuid(),
  -- Owner. Set from the verified session on the server, never from the request body.
  user_id uuid not null references auth.users (id) on delete cascade,
  -- The saved listing. Points at the existing table; the listing itself is never copied.
  property_id uuid not null references public.properties (id) on delete cascade,
  created_at timestamptz not null default now(),
  -- The same user cannot save the same property twice.
  constraint saved_properties_user_property_unique unique (user_id, property_id)
);

-- Lists "my shortlist" quickly (every read filters by user_id).
create index if not exists saved_properties_user_id_idx
  on public.saved_properties (user_id);

-- ---------------------------------------------------------------------------
-- Row Level Security: the database refuses other people's rows.
-- ---------------------------------------------------------------------------
alter table public.saved_properties enable row level security;

drop policy if exists saved_properties_select_own on public.saved_properties;
create policy saved_properties_select_own
  on public.saved_properties
  for select
  to authenticated
  using (user_id = auth.uid());

drop policy if exists saved_properties_insert_own on public.saved_properties;
create policy saved_properties_insert_own
  on public.saved_properties
  for insert
  to authenticated
  with check (user_id = auth.uid());

drop policy if exists saved_properties_update_own on public.saved_properties;
create policy saved_properties_update_own
  on public.saved_properties
  for update
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists saved_properties_delete_own on public.saved_properties;
create policy saved_properties_delete_own
  on public.saved_properties
  for delete
  to authenticated
  using (user_id = auth.uid());

-- ---------------------------------------------------------------------------
-- Privileges: signed-out visitors get nothing; signed-in users still pass RLS above.
-- ---------------------------------------------------------------------------
revoke all on table public.saved_properties from anon;
grant select, insert, update, delete on table public.saved_properties to authenticated;

comment on table public.saved_properties is
  'Private per-investor shortlist. Each signed-in user can read and change only their own rows.';
