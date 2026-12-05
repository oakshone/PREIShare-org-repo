// src/components/saved/MoreLikeThis.tsx
// "More like this" for one saved property: up to 3 other listings closest in meaning to it.
//
// Uses the EXISTING search, nothing new:
//   GET /api/properties/search?q=…&limit=… (src/routes/api/properties/search.ts)
//   → searchProperties(query, limit) in src/lib/property-search.ts
//   → public.match_properties, as the signed-in user (RLS applies).
// searchProperties is server-only (createServerOnlyFn), so a browser component reaches it
// through that API route, the same way src/routes/search.tsx does. No SQL, no new rpc name,
// no new module, no Supabase client, no keys.
//
// searchProperties takes words, not an id, so the query is this listing's own title and
// description. The saved property itself is usually the closest match, so it is removed by
// property_id; the rest keep the server's order (best match first) and are never re-sorted.
import { useEffect, useState } from 'react'
import type { SavedProperty } from '../../types'

type SimilarListing = {
  id: string
  title: string
}

type MoreLikeThisProps = {
  saved: SavedProperty
}

const MAX_SIMILAR = 3

/** The search API rejects queries over 500 characters (MAX_QUERY_LENGTH in the API route). */
const MAX_QUERY_LENGTH = 500

/** This listing's own words, used as the search text. */
function toQuery(saved: SavedProperty): string {
  return `${saved.listing.title}. ${saved.listing.description}`.slice(0, MAX_QUERY_LENGTH).trim()
}

/** Keeps only well-formed { id, title } hits from the untrusted JSON body, in server order. */
function readResults(body: unknown): SimilarListing[] {
  if (typeof body !== 'object' || body === null || !('results' in body)) return []
  if (!Array.isArray(body.results)) return []
  const listings: SimilarListing[] = []
  for (const row of body.results as unknown[]) {
    if (typeof row !== 'object' || row === null) continue
    const { id, title } = row as { id?: unknown; title?: unknown }
    if (typeof id === 'string' && typeof title === 'string') listings.push({ id, title })
  }
  return listings
}

export function MoreLikeThis({ saved }: MoreLikeThisProps) {
  const propertyId = saved.property_id
  const query = toQuery(saved)
  const [items, setItems] = useState<SimilarListing[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    let ignore = false

    async function loadSimilar() {
      setStatus('loading')
      try {
        // One extra, because the saved property itself is usually the top match.
        const params = new URLSearchParams({ q: query, limit: String(MAX_SIMILAR + 1) })
        const response = await fetch(`/api/properties/search?${params.toString()}`)
        if (!response.ok) {
          if (!ignore) setStatus('error')
          return
        }
        const body: unknown = await response.json().catch(() => null)
        const others = readResults(body)
          .filter((row) => row.id !== propertyId)
          .slice(0, MAX_SIMILAR)
        if (!ignore) {
          setItems(others)
          setStatus('ready')
        }
      } catch {
        if (!ignore) setStatus('error')
      }
    }

    void loadSimilar()
    return () => {
      ignore = true
    }
  }, [propertyId, query])

  if (status === 'loading') {
    return (
      <p role="status" className="m-0 text-sm text-(--sea-ink-soft)">
        Looking for similar listings…
      </p>
    )
  }

  if (status === 'error') {
    return (
      <p role="alert" className="m-0 text-sm text-(--danger)">
        Similar listings could not be loaded. Try again later.
      </p>
    )
  }

  if (items.length === 0) {
    return <p className="m-0 text-sm text-(--sea-ink-soft)">No similar listings yet.</p>
  }

  return (
    <section aria-label={`More like ${saved.listing.title}`} className="flex flex-col gap-2">
      <h2 className="m-0 text-base font-semibold text-(--sea-ink)">More like this</h2>
      <ul className="m-0 flex list-disc flex-col gap-1 pl-5 text-sm text-(--sea-ink)">
        {items.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </section>
  )
}

export default MoreLikeThis
