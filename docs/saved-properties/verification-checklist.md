# Saved Properties verification checklist

How to check the Saved Properties shortlist before the merge PR. Feature brief: `docs/saved-properties/feature-brief.md`. Data model and policies: `docs/saved-properties/data-model.md`.

## How to run the checks that already exist
- From the project folder, run the typecheck script named in `package.json`: `npm run typecheck` (`tsc --noEmit`).
- Then run the test script named in `package.json`: `npm run test` (today: `node src/lib/embeddings/self-check.ts`).
- Those scripts are already what `.github/workflows/pr-ci.yml` runs in the `PR checks` job (with install, lint and build).
- Do not add a second GitHub Actions workflow. Do not add a file under `.github/workflows`.
- Automated ownership cases live in `src/server/saved-properties.test.ts` and call `savedRowBelongsToUser(rowUserId, sessionUserId)`. Cases: same id → true; different id → false; missing signed-in id → false; missing row id → false; two missing ids → false.
- **Open gap (2026-12-05):** `npm run test` does not run `saved-properties.test.ts` yet, so `PR checks` does not run these cases. Running it directly with `node --test src/server/saved-properties.test.ts` also fails (`ERR_MODULE_NOT_FOUND`), because `src/server/saved-properties.ts` imports files without a `.ts` extension, which plain Node cannot load. The five cases pass once that loading is fixed. Fixing it means changing the `test` script in `package.json`; that is a separate decision, not part of this checklist.

## Two-investor thought experiment (Row Level Security)
- Investor A saves a property. The row's `user_id` is A's id, the same id `auth.uid()` returns for A. The server sets it from the verified session (`getSessionUser()` → `auth.getUser()`), never from the browser; a `userId` / `user_id` sent by the browser is refused.
- Investor B signs in. B's shortlist query (`listSavedProperties`) must not return A's row: policy `saved_properties_select_own`, `USING (user_id = auth.uid())`.
- If B tries to remove A's row, the database must refuse because the row does not belong to B: policy `saved_properties_delete_own`. A refused delete returns 0 rows, not an error, so `removeSavedProperty` reports `removed: false`, never "removed".
- If B tries to save a row in A's name, `saved_properties_insert_own` (`WITH CHECK (user_id = auth.uid())`) refuses it.
- Signed-out visitors get nothing: `revoke all on table public.saved_properties from anon`, and no policy targets `anon`.
- Hiding Save or Remove in the browser is not the protection. Row Level Security is the lock. `savedRowBelongsToUser` and the `.eq('user_id', user.id)` filters must agree with that rule; they do not replace it.
- Read-only check in the Supabase SQL Editor (no writes): `select policyname, cmd, qual, with_check from pg_policies where tablename = 'saved_properties';` → four policies, all `(user_id = auth.uid())`.

## /saved sign-in gate
- While signed out, open `/saved` (`src/routes/saved.tsx`).
- Expect the app's existing signed-out behavior: `beforeLoad` calls `getCurrentUser()` (the same session helper as the `/dashboard` guard) and redirects to `/auth/login?redirect=/saved`. After signing in, you return to `/saved`.
- The loader (`listSavedProperties()`, no arguments, no owner id from the URL) never runs while signed out, and the page never renders.
- A signed-out visitor must not see another investor's shortlist.
- Signed in with nothing saved: the empty state ("You have not saved any properties yet…" plus a Search properties link). `More like this` does not load.
- If loading fails: "We could not load your shortlist. Please try again." (fixed text, never the server's wording, never the empty state).
- The **Saved** link in `src/components/layout/navConfig.ts` is only a signpost; the route guard is the gate.
- Do not build a new auth system for this check.

## Save and remove
- One shared control: `src/components/listings/SavePropertyButton.tsx`. Do not build a second button.
- Labels: **Save** → **Saving…** → **Saved**. Clicking **Saved** removes it (**Removing…** → **Save**). There is no separate "Remove" label; the **Saved** state is the remove control (`aria-pressed`, screen-reader label "Remove … from saved").
- On failure the label stays as it was and the alert shows a fixed sentence: "We could not update your shortlist. Nothing was changed. Please try again."
- **Search results** (`src/components/search/SearchResults.tsx`, on `/search`): one button per hit, `propertyId={match.id}` (a `public.properties` id).
  - Signed in: Save adds the property for this investor only; the button shows **Saved**. Clicking it again removes only this investor's row.
  - Saving the same property twice keeps one row (unique `(user_id, property_id)`).
  - Every button starts as **Save** after a reload; it is not told what is already saved yet.
- **Listing cards** (`src/components/listings/ListingCard.tsx`, on `/dashboard/listings`): the same button, `propertyId={listing.id}`.
  - **Known gap:** that id comes from `public.property_listings` (each sponsor's own listings), but the shortlist points at `public.properties`. Save here is expected to show the failure sentence and save nothing. Raise with the mentor; do not change the data model inside this check.
- Read-only check after saving (SQL Editor): `select count(*) from public.saved_properties;`

## More Like This
- `src/components/saved/MoreLikeThis.tsx` reuses the existing search helper `searchProperties` (`src/lib/property-search.ts`), which calls the existing `match_properties` function. A thin server function in the same file only forwards to it, so the OpenAI key, Supabase client and session stay on the server.
- It searches with the saved listing's own title and description, removes that property by `property_id`, and shows up to 3 titles in the server's order.
- It does not add a second embedding column, a new pgvector migration, a new rpc name, or a recreated `properties` table. No embeddings are sent to the browser.
- Each saved row runs one search, which is one embedding call.

## Secrets
- No service role key, anon key, password, or live project URL belongs in the test or in this checklist.
- The shortlist never uses the service role key; every query runs as the signed-in user through `getSupabaseServerClient()`.
