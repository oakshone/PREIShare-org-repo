// src/server/saved-properties.ts
// Server-only list / save / remove for the signed-in investor's private shortlist.
//
// Table: public.saved_properties (supabase/migrations/20260415000000_saved_properties.sql).
// Shape: SavedProperty in src/types/saved-property.ts (row columns + `listing` for the screen).
//
// Every handler runs only on the server (createServerFn); browser code calls them as RPCs and
// none of this code ships to the client. Each one:
//   1. checks the session with getSessionUser() (verified auth.getUser()); no user → error,
//   2. uses only the server Supabase client (anon key + the user's cookies), so RLS applies;
//      never the browser client or the service-role key,
//   3. takes user_id from the session only. The browser may send a property id; if it sends
//      a user id, the request is refused.
// RLS (user_id = auth.uid()) is the real lock; the .eq('user_id', …) filters and
// savedRowBelongsToUser() are a second check.
//
// Listing fields (title, description, city) are read from the existing public.properties
// table, never copied into saved_properties, and never the embedding column.
//
// Not wired into UI routes yet.
import { createServerFn } from '@tanstack/react-start'
import { getSessionUser } from '../lib/auth/session'
import { getSupabaseServerClient } from '../lib/supabase/server'
import type { SavedProperty } from '../types'

type ServerClient = ReturnType<typeof getSupabaseServerClient>

/** Columns stored on saved_properties (what a SELECT of this table returns). */
type SavedRow = Omit<SavedProperty, 'listing'>

/** Screen fields from public.properties. */
type Listing = SavedProperty['listing']

/** What the browser may send. user_id / userId are listed only so they can be refused. */
type SavedPropertyInput = {
  propertyId?: string
  userId?: string
  user_id?: string
}

export type ListSavedResult =
  | { ok: true; items: SavedProperty[] }
  | { ok: false; error: string }

export type SavePropertyResult =
  | { ok: true; saved: SavedProperty }
  | { ok: false; error: string }

export type RemoveSavedResult =
  | { ok: true; removed: boolean }
  | { ok: false; error: string }

const SAVED_COLUMNS = 'id, user_id, property_id, created_at'

/** True only when both ids are non-empty strings and equal. */
export function savedRowBelongsToUser(
  rowUserId: string | null | undefined,
  sessionUserId: string | null | undefined,
): boolean {
  if (typeof rowUserId !== 'string' || rowUserId.length === 0) return false
  if (typeof sessionUserId !== 'string' || sessionUserId.length === 0) return false
  return rowUserId === sessionUserId
}

function toSavedProperty(row: SavedRow, listing: Listing): SavedProperty {
  return {
    id: row.id,
    user_id: row.user_id,
    property_id: row.property_id,
    created_at: row.created_at,
    listing,
  }
}

/** Untrusted body → a trimmed property id, or an error. Never accepts a user id. */
function propertyIdFromBrowser(
  input: SavedPropertyInput | undefined,
): { ok: true; propertyId: string } | { ok: false; error: string } {
  if (input?.userId || input?.user_id) {
    return { ok: false, error: 'Do not send a user id from the browser.' }
  }
  const propertyId = typeof input?.propertyId === 'string' ? input.propertyId.trim() : ''
  if (!propertyId) {
    return { ok: false, error: 'A property id is required.' }
  }
  return { ok: true, propertyId }
}

/** Screen fields for these property ids, from public.properties. null = the query failed. */
async function listingsById(
  supabase: ServerClient,
  propertyIds: string[],
): Promise<Map<string, Listing> | null> {
  const listings = new Map<string, Listing>()
  if (propertyIds.length === 0) return listings

  const { data, error } = await supabase
    .from('properties')
    .select('id, title, description, city')
    .in('id', propertyIds)

  if (error) {
    console.error('[server/saved-properties] Listing lookup failed:', error)
    return null
  }
  for (const row of data ?? []) {
    listings.set(row.id, { title: row.title, description: row.description, city: row.city })
  }
  return listings
}

/** Loader: the signed-in investor's shortlist, newest first (RLS + session). */
export const listSavedProperties = createServerFn({ method: 'GET' }).handler(
  async (): Promise<ListSavedResult> => {
    const user = await getSessionUser()
    if (!user) return { ok: false, error: 'Sign in required.' }

    const supabase = getSupabaseServerClient()
    const { data, error } = await supabase
      .from('saved_properties')
      .select(SAVED_COLUMNS)
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('[server/saved-properties] List failed:', error)
      return { ok: false, error: 'Could not load your saved properties.' }
    }

    const rows = (data ?? []).filter((row) => savedRowBelongsToUser(row.user_id, user.id))
    const listings = await listingsById(
      supabase,
      rows.map((row) => row.property_id),
    )
    if (!listings) return { ok: false, error: 'Could not load your saved properties.' }

    const items: SavedProperty[] = []
    for (const row of rows) {
      const listing = listings.get(row.property_id)
      if (listing) items.push(toSavedProperty(row, listing))
    }
    return { ok: true, items }
  },
)

/** Action: save one property for the session user. Saving twice returns the existing row. */
export const saveProperty = createServerFn({ method: 'POST' })
  // Typed for callers; the handler re-checks it, because the body is untrusted.
  .validator((input: SavedPropertyInput) => input)
  .handler(async ({ data }): Promise<SavePropertyResult> => {
    const property = propertyIdFromBrowser(data)
    if (!property.ok) return property

    const user = await getSessionUser()
    if (!user) return { ok: false, error: 'Sign in required.' }

    const supabase = getSupabaseServerClient()

    const listings = await listingsById(supabase, [property.propertyId])
    if (!listings) return { ok: false, error: 'Could not save this property.' }
    const listing = listings.get(property.propertyId)
    if (!listing) return { ok: false, error: 'That property was not found.' }

    const { data: existing, error: readError } = await supabase
      .from('saved_properties')
      .select(SAVED_COLUMNS)
      .eq('user_id', user.id)
      .eq('property_id', property.propertyId)
      .maybeSingle()

    if (readError) {
      console.error('[server/saved-properties] Shortlist check failed:', readError)
      return { ok: false, error: 'Could not check your shortlist.' }
    }
    if (existing && savedRowBelongsToUser(existing.user_id, user.id)) {
      return { ok: true, saved: toSavedProperty(existing, listing) }
    }

    const { data: inserted, error: insertError } = await supabase
      .from('saved_properties')
      .insert({
        user_id: user.id, // owner from session only; RLS WITH CHECK double-checks it
        property_id: property.propertyId,
      })
      .select(SAVED_COLUMNS)
      .single()

    if (insertError) {
      // Two saves at once can both pass the check above; the unique (user_id, property_id)
      // constraint stops the second insert, so read the row the first one created.
      const { data: again } = await supabase
        .from('saved_properties')
        .select(SAVED_COLUMNS)
        .eq('user_id', user.id)
        .eq('property_id', property.propertyId)
        .maybeSingle()
      if (again && savedRowBelongsToUser(again.user_id, user.id)) {
        return { ok: true, saved: toSavedProperty(again, listing) }
      }
      console.error('[server/saved-properties] Insert failed:', insertError)
      return { ok: false, error: 'Could not save this property.' }
    }

    if (!inserted || !savedRowBelongsToUser(inserted.user_id, user.id)) {
      return { ok: false, error: 'Could not save this property.' }
    }
    return { ok: true, saved: toSavedProperty(inserted, listing) }
  })

/** Action: remove one property from the session user's shortlist. */
export const removeSavedProperty = createServerFn({ method: 'POST' })
  .validator((input: SavedPropertyInput) => input)
  .handler(async ({ data }): Promise<RemoveSavedResult> => {
    const property = propertyIdFromBrowser(data)
    if (!property.ok) return property

    const user = await getSessionUser()
    if (!user) return { ok: false, error: 'Sign in required.' }

    const supabase = getSupabaseServerClient()

    const { data: existing, error: readError } = await supabase
      .from('saved_properties')
      .select('id, user_id, property_id')
      .eq('user_id', user.id)
      .eq('property_id', property.propertyId)
      .maybeSingle()

    if (readError) {
      console.error('[server/saved-properties] Shortlist check failed:', readError)
      return { ok: false, error: 'Could not check your shortlist.' }
    }
    if (!existing) return { ok: true, removed: false }
    if (!savedRowBelongsToUser(existing.user_id, user.id)) {
      return { ok: false, error: 'You can only remove your own saved property.' }
    }

    const { data: deleted, error: deleteError } = await supabase
      .from('saved_properties')
      .delete()
      .eq('id', existing.id)
      .eq('user_id', user.id)
      .select('id')

    if (deleteError) {
      console.error('[server/saved-properties] Delete failed:', deleteError)
      return { ok: false, error: 'Could not remove this property.' }
    }
    // A delete RLS blocks returns 0 rows, not an error: report it as not removed.
    return { ok: true, removed: (deleted ?? []).length > 0 }
  })
