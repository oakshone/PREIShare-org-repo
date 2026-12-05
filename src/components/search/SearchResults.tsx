// src/components/search/SearchResults.tsx
// The ranked list of search hits for /search (src/routes/search.tsx), moved here unchanged from
// that page, plus one SavePropertyButton per hit.
//
// Rules (same as the page):
// - NO client-side re-ranking. Hits are shown in exactly the order the server returns
//   (best match first, decided by match_properties). Never sort, filter, or reorder them here.
// - NO fake or computed scores. The score shown is the server's `similarity` field, only
//   rounded for display. Never invent, rescale, or turn it into a percentage.
// - No search or save logic here: the page fetches the hits, and SavePropertyButton calls the
//   server functions. Each button gets that hit's id, which is a public.properties id.
import type { PropertyMatch } from '../../lib/property-search'
import { SavePropertyButton } from '../listings/SavePropertyButton'

const SNIPPET_LENGTH = 160

/** First part of the description, cut at a word boundary. Shortens text only; never touches order or score. */
function toSnippet(description: string): string {
  if (description.length <= SNIPPET_LENGTH) return description
  const cut = description.slice(0, SNIPPET_LENGTH)
  return `${cut.slice(0, cut.lastIndexOf(' ')) || cut}…`
}

export type SearchResultsProps = {
  /** Hits in server order (best match first). */
  results: PropertyMatch[]
}

export function SearchResults({ results }: SearchResultsProps) {
  return (
    <ol className="m-0 flex list-none flex-col gap-3 p-0">
      {results.map((match, index) => (
        <li key={match.id} className="island-shell rounded-xl p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="m-0 text-lg font-semibold text-(--sea-ink)">
              {index + 1}. {match.title}
            </h2>
            <span className="text-sm text-(--sea-ink-soft) tabular-nums">
              Score {match.similarity.toFixed(3)}
            </span>
          </div>
          <p className="m-0 mt-1 text-sm leading-6 text-(--sea-ink-soft)">
            {toSnippet(match.description)}
          </p>
          {match.city ? (
            <p className="m-0 mt-1 text-xs text-(--sea-ink-soft)">{match.city}</p>
          ) : null}
          <div className="mt-2">
            <SavePropertyButton propertyId={match.id} propertyTitle={match.title} />
          </div>
        </li>
      ))}
    </ol>
  )
}
