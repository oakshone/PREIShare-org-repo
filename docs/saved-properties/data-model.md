# Saved properties data model

## Migration file
- Path: supabase/migrations/20260415000000_saved_properties.sql
- Creates: public.saved_properties, unique (user_id, property_id), index on user_id, RLS, four policies
- Does not create: properties, property_listings, pgvector, an embedding column, or match_properties

## Columns (later steps must keep these names)

| Column | Type | Rule |
| --- | --- | --- |
| id | uuid | primary key, default gen_random_uuid() |
| user_id | uuid | not null, references auth.users(id) on delete cascade, compared to auth.uid() |
| property_id | uuid | not null, references the EXISTING listings table public.properties(id) on delete cascade |
| created_at | timestamptz | not null, default now() |

## Foreign key target
- Listings table used: public.properties
- Why this name: the feature brief's inspection log names `properties` as the listings investors search, and it holds the existing `embedding` column that `match_properties` uses for More like this (supabase/migrations/20250315000000_enable_pgvector_properties.sql). The sponsor-owned `property_listings` table has no embedding column and is not the save target.
- This migration does not CREATE that table: yes

## Policies (plain language)

| Policy | Action | Who | Rule |
| --- | --- | --- | --- |
| saved_properties_select_own | SELECT | authenticated | USING user_id = auth.uid() |
| saved_properties_insert_own | INSERT | authenticated | WITH CHECK user_id = auth.uid() |
| saved_properties_update_own | UPDATE | authenticated | USING and WITH CHECK user_id = auth.uid() |
| saved_properties_delete_own | DELETE | authenticated | USING user_id = auth.uid() |
| (none) | any | anon | no policy; privileges revoked |

## Second-pass review (Jackson Nieporte writes this, not the agent)
- Reviewed SQL before apply: yes, compared line by line with the course comparison scaffold
- Reviewer: Jackson Nieporte
- Date: 2026-11-30
- Problems sent back to the agent: none

## Apply status
- Existing Supabase project label only (no URL with a key, no password): PREIshare (the existing development project, the same one recorded in docs/semantic-search-verification.md)
- Applied / Not applied yet: Applied, 2026-11-30, by hand in the Supabase SQL Editor (no CLI). Read-only checks afterwards: the table exists with RLS on, 4 policies all use (user_id = auth.uid()), and it has 0 rows.
- New Supabase project created: no

## Risks
- A hidden Save button is not isolation. These policies are.
- The service role bypasses RLS. That key is not in this repo.
- Owner ids come from the verified session (`auth.getUser()`) on the server, never from the request body.
- A blocked UPDATE or DELETE returns 0 rows, not an error. Treat 0 rows as "not found", never "saved".

## Follow-up for the server-code step
- Add `saved_properties` to `src/lib/supabase/types.ts` when the server code is written (this step was limited to two files).
