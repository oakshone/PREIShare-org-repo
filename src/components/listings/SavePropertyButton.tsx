// src/components/listings/SavePropertyButton.tsx
// Save / Unsave toggle for one property on the signed-in investor's shortlist.
//
// Calls the server functions in src/server/saved-properties.ts:
//   saveProperty({ data: { propertyId } })        → { ok: true, saved } | { ok: false, error }
//   removeSavedProperty({ data: { propertyId } }) → { ok: true, removed } | { ok: false, error }
// Failures come back as a returned result (ok: false), not a thrown error. try/catch is only for
// the network call itself failing. The alert always shows a fixed sentence, never result.error,
// so no server or database wording reaches the screen.
//
// Sends ONLY the property id. Never a user id: the server takes the owner from the session and
// refuses a user id from the browser. No Supabase client here, no env values, no service-role key.
// Hiding or showing this button is not security; the server check and RLS are.
//
// Not placed on any card or page yet.
import { useState } from 'react'
import { removeSavedProperty, saveProperty } from '../../server/saved-properties'

const UPDATE_FAILED =
  'We could not update your shortlist. Nothing was changed. Please try again.'

export type SavePropertyButtonProps = {
  /** id of the row in public.properties (not the saved_properties row id). */
  propertyId: string
  /** Listing title, used in the button's accessible name. */
  propertyTitle: string
  /** Whether this property is already on the shortlist when the button first shows. */
  initialSaved?: boolean
  /** Called after the server confirms a change, with the new saved state. */
  onSavedChange?: (saved: boolean) => void
}

export function SavePropertyButton({
  propertyId,
  propertyTitle,
  initialSaved = false,
  onSavedChange,
}: SavePropertyButtonProps) {
  const [saved, setSaved] = useState(initialSaved)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleClick() {
    setPending(true)
    setError(null)
    try {
      if (saved) {
        const result = await removeSavedProperty({ data: { propertyId } })
        if (!result.ok) {
          setError(UPDATE_FAILED)
          return
        }
        // removed: false means there was nothing to remove, so it isn't saved either way.
        setSaved(false)
        onSavedChange?.(false)
      } else {
        const result = await saveProperty({ data: { propertyId } })
        if (!result.ok) {
          setError(UPDATE_FAILED)
          return
        }
        setSaved(true)
        onSavedChange?.(true)
      }
    } catch {
      setError("Couldn't reach the server. Try again.")
    } finally {
      setPending(false)
    }
  }

  const label = pending ? (saved ? 'Removing…' : 'Saving…') : saved ? 'Saved' : 'Save'

  return (
    <div className="flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={handleClick}
        disabled={pending}
        aria-pressed={saved}
        aria-label={saved ? `Remove ${propertyTitle} from saved` : `Save ${propertyTitle}`}
        className="rounded-xl border border-(--line) px-3 py-1 text-sm font-semibold text-(--sea-ink) hover:bg-(--link-bg-hover) disabled:opacity-60 aria-pressed:bg-(--chip-bg)"
      >
        {label}
      </button>
      {error ? (
        <p role="alert" className="m-0 text-xs text-(--danger)">
          {error}
        </p>
      ) : null}
    </div>
  )
}
