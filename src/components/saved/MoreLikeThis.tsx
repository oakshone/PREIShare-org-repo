// src/components/saved/MoreLikeThis.tsx
// "More like this" for one saved property: up to 3 other listings closest in meaning to it.
//
// Uses the EXISTING helper, nothing new:
//   searchProperties(query, limit) in src/lib/property-search.ts
//   → public.match_properties, as the signed-in user (RLS applies; it checks sign-in itself).
// searchProperties is server-only (createServerOnlyFn) and would throw in the browser, so
// findSimilarProperties below is a thin server function that only forwards to it. The browser
// calls it as an RPC; its body (and the helper, OpenAI key and Supabase client) stays on the
// server. No SQL, no new rpc name, no new module, no Supabase client or keys in the browser.
//
// searchProperties takes words, not an id, so the query is this listing's own title and
// description. The saved property itself is usually the closest match, so it is removed by
// property_id; the rest keep the server's order (best match first) and are never re-sorted.
import { createServerFn } from '@tanstack/react-start'
import { useEffect, useState } from 'react'
import { searchProperties } from '../../lib/property-search'
import type { PropertySearchResult } from '../../lib/property-search'
import type { SavedProperty } from '../../types/saved-property'

type SimilarListing = {
  id: string
  title: string
}

type MoreLikeThisProps = {
  saved: SavedProperty
}

const MAX_SIMILAR = 3

/** Same cap as the search API (MAX_QUERY_LENGTH in src/routes/api/properties/search.ts). */
const MAX_QUERY_LENGTH = 500

/** One extra, because the saved property itself is usually the top match. */
const SEARCH_LIMIT = MAX_SIMILAR + 1

/**
 * Thin server-side wrapper: forwards to the existing searchProperties export.
 * The browser body is untrusted, so the query is cut to the same 500-character cap as the
 * search API and the limit is fixed here, so a caller can't send a huge text to OpenAI.
 */
const findSimilarProperties = createServerFn({ method: 'GET' })
  .validator((input: { query: string }) => input)
  .handler(async ({ data }): Promise<PropertySearchResult> => {
    const query = typeof data?.query === 'string' ? data.query.slice(0, MAX_QUERY_LENGTH) : ''
    return searchProperties(query, SEARCH_LIMIT)
  })

/** This listing's own words, used as the search text. */
function toQuery(saved: SavedProperty): string {
  return `${saved.listing.title}. ${saved.listing.description}`.slice(0, MAX_QUERY_LENGTH).trim()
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
        // Call the EXISTING helper (through the wrapper) with the argument shape it accepts.
        const result = await findSimilarProperties({ data: { query } })
        if (!result.ok) {
          if (!ignore) setStatus('error')
          return
        }
        const others: SimilarListing[] = result.matches
          .filter((row) => row.id !== propertyId)
          .slice(0, MAX_SIMILAR)
          .map((row) => ({ id: row.id, title: row.title }))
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
