// src/routes/saved.tsx
// /saved: the signed-in investor's private shortlist.
//
// - Guard: beforeLoad runs before any data loads and checks sign-in on the server through
//   getCurrentUser (the same session helper the /dashboard guard uses; verified with
//   auth.getUser()). Signed-out visitors go to /auth/login and come back here afterwards.
// - Data: the loader calls listSavedProperties (src/server/saved-properties.ts) with NO
//   arguments. The owner comes from the session on the server, never from the URL, search
//   params, or route params; RLS (user_id = auth.uid()) returns only this investor's rows.
// - Empty list shows an empty state. A failure ({ ok: false }) is thrown so SavedError shows a
//   fixed sentence: never the server's wording, and never the empty state.
// - Each saved row embeds MoreLikeThis (src/components/saved/MoreLikeThis.tsx).
import { createFileRoute, Link, redirect } from '@tanstack/react-router'
import { MoreLikeThis } from '../components/saved/MoreLikeThis'
import { getCurrentUser } from '../lib/auth.functions'
import { listSavedProperties } from '../server/saved-properties'
import type { SavedProperty } from '../types/saved-property'

type SavedPageData = {
  saved: SavedProperty[]
}

export const Route = createFileRoute('/saved')({
  beforeLoad: async ({ location }) => {
    const user = await getCurrentUser()
    if (!user) {
      // Same login page the dashboard guard uses. Not a new login page.
      throw redirect({ to: '/auth/login', search: { redirect: location.href } })
    }
    return { user }
  },
  loader: async (): Promise<SavedPageData> => {
    // Owner comes from the session inside listSavedProperties.
    // Do not read user_id from the URL, search params, or route params.
    const result = await listSavedProperties()
    if (!result.ok) {
      // The real reason is already in the server log; SavedError shows a fixed sentence.
      throw new Error('Saved properties could not be loaded.')
    }
    return { saved: result.items }
  },
  errorComponent: SavedError,
  component: SavedPage,
})

const headerSectionClass = 'island-shell rounded-2xl p-6 sm:p-8'
const titleClass = 'display-title m-0 text-4xl font-bold text-(--sea-ink) sm:text-5xl'

function SavedPage() {
  const { saved } = Route.useLoaderData()

  return (
    <main className="page-wrap px-4 py-12">
      <section aria-labelledby="saved-heading" className={headerSectionClass}>
        <p className="island-kicker mb-2">Your shortlist</p>
        <h1 id="saved-heading" className={titleClass}>
          Saved properties
        </h1>
        <p className="m-0 mt-3 max-w-3xl text-base leading-8 text-(--sea-ink-soft)">
          Only you can see this list.
        </p>
      </section>

      <section className="mt-6">
        {saved.length === 0 ? (
          <div className="flex flex-col items-start gap-3 rounded-xl border border-dashed border-(--line) p-6">
            <p className="m-0 text-sm text-(--sea-ink-soft)">
              You have not saved any properties yet. Search for listings and press Save to add
              them here.
            </p>
            <Link
              to="/search"
              className="rounded-xl bg-(--sea-ink) px-4 py-2 text-sm font-semibold text-white no-underline"
            >
              Search properties
            </Link>
          </div>
        ) : (
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {saved.map((item) => (
              <li key={item.id} className="island-shell flex flex-col gap-3 rounded-xl p-4">
                <div className="flex flex-col gap-1">
                  <h2 className="m-0 text-lg font-semibold text-(--sea-ink)">{item.listing.title}</h2>
                  {item.listing.city ? (
                    <p className="m-0 text-xs text-(--sea-ink-soft)">{item.listing.city}</p>
                  ) : null}
                </div>
                {/* MoreLikeThis's real prop is the whole saved row; it reads item.property_id itself. */}
                <MoreLikeThis saved={item} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

function SavedError() {
  return (
    <main className="page-wrap px-4 py-12">
      <section className={headerSectionClass}>
        <h1 className={titleClass}>Saved properties</h1>
        <p role="alert" className="m-0 mt-3 text-sm font-semibold text-(--danger)">
          We could not load your shortlist. Please try again.
        </p>
      </section>
    </main>
  )
}
