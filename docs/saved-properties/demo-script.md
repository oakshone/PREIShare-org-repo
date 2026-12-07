# Saved Properties sponsor demo script

Audience: a sponsor who does not write code.
Branch: feature/saved-properties
This file is the talk track only. It is not the rehearsal notes and not a pull request.

## Who this is for

For a sponsor who wants to see the new private Saved list. We will click through it in the PREIshare app you already have, running from the feature branch, and we will not tour any code.

## What not to claim

Say these limits out loud if the sponsor asks "is this a new site?"

- This is not a new website and not a new hosting project. It is the same PREIshare app.
- We did not add a second embedding column, and we did not add a new similarity function. More like this reuses the search this app already had.
- This script is not proof the change is merged, and it is not proof it is already on the public Production URL.
- We will not show passwords, keys, or .env values.
- Hiding the Save button is not what keeps the list private.
- Save on a sponsor's own listing cards does not work yet. Today it shows "We could not update your shortlist. Nothing was changed. Please try again." The working Save is on the search results. Say this as a known gap; do not imply the card save works.
- There is no remove button on the Saved page yet. Removing is done by pressing **Saved** again on a search result.

## People in the demo

- Investor A: the test account that saves a property. Start with nothing saved. Do not write the password here.
- Investor B: a different test account you already have. Used only to show B cannot see A's shortlist. Do not create a new database.

## Click map

Every beat below appears in this table, in the order of the talk track. Paths are files that already exist.

| Beat | What you click | Words on screen | File this click maps to | Why this shows the list is private |
| --- | --- | --- | --- | --- |
| Sign in as Investor A | Open `/saved` while signed out, then the **Sign in** button on the sign-in page | **Sponsor sign in**, then **Saved properties** and "You have not saved any properties yet." | src/routes/saved.tsx sends a visitor who is not signed in to the existing login page (src/routes/auth/login.tsx) | The shortlist is not a public page |
| Save from a property card | **Save** on a card on the **Listings** page in the dashboard | **Save** → **Saving…** → back to **Save**, with "We could not update your shortlist. Nothing was changed. Please try again." (known gap) | src/components/listings/ListingCard.tsx and src/components/listings/SavePropertyButton.tsx | The button only asks; the server decides. Even here, nothing is saved into anyone's list by mistake |
| Same control on search | **Search properties** on the Saved page, then **Search**, then **Save** on one result | **Save** → **Saving…** → **Saved** | src/components/search/SearchResults.tsx and src/components/listings/SavePropertyButton.tsx | Search listings are shared. Only the shortlist row is private |
| Remove one | **Saved** on a second result you saved | **Saved** → **Removing…** → **Save** | src/components/listings/SavePropertyButton.tsx | This account removes its own row. The listing stays for everyone else |
| Open Saved | Nav label **Saved** in the dashboard navigation (or the browser's Back button to the Saved page) | **Saved properties**. The path is /saved, not /saved-properties | src/components/layout/navConfig.ts and src/routes/saved.tsx | The page loads this account's rows. Do not type a user id in the address |
| More like this | Point at the **More like this** block under the saved property | **More like this**; while waiting, "Looking for similar listings…"; if none, "No similar listings yet." | src/components/saved/MoreLikeThis.tsx | Suggestions are similar listings, not another investor's private saves. No new embedding column |
| Investor B | **Sign out** in the dashboard header, then **Sign in** as B and open Saved | B sees "You have not saved any properties yet." (or B's own saves), and A's property is absent | src/routes/saved.tsx (with src/components/dashboard/SignOutButton.tsx) | Same app, different account. The database keeps each shortlist private |

## Talk track

Full sentences to say. No code.

**Order change, and why:** the suggested order puts Remove after More like this, but in this app removing only works on the search results (pressing **Saved** again); the Saved page has no remove button. So we save two properties on search, remove one there, and then open Saved with one property still on it. That keeps More like this on screen.

### 1. Sign in as Investor A

Say: "Your saved list is private, so the app asks who you are first."
Click: open `/saved` while signed out. The app sends you to the existing **Sponsor sign in** page. Enter Investor A's test account and press **Sign in**.
You should see: the **Saved properties** page, with "You have not saved any properties yet. Search for listings and press Save to add them here."
Privacy, in sponsor words: a person who is not signed in does not get this shortlist.

### 2. Save a property from a card

Say: "The same Save button is also on the sponsor's own listing cards. Here it can't save yet; that's a known gap we're fixing, and you'll see the working version on search next."
Click: in the dashboard, open **Listings** and press **Save** on one card.
You should see: **Saving…**, then the button goes back to **Save** with "We could not update your shortlist. Nothing was changed. Please try again."
Privacy, in sponsor words: the button only asks; the server decides whose list a save goes into, so nothing lands in the wrong list even when it fails.

### 3. Show the same control on search results

Say: "Search shows the listings everyone shares. Saving one just adds it to your own private list."
Click: on the Saved page, press **Search properties**, type the demo phrase, press **Search**. Press **Save** on two results.
You should see: each button go **Saving…**, then **Saved**.
Privacy, in sponsor words: we did not make the listing private. We added it to this investor's shortlist.

### 4. Remove one

Say: "Changed your mind? Press it again. That takes it off your list; the listing itself stays for everyone else."
Click: press **Saved** on the second result.
You should see: **Removing…**, then **Save**. That property is off A's shortlist.
Privacy, in sponsor words: only this account's row changes.

### 5. Open Saved

Say: "All your saves live in one place."
Click: the nav label **Saved** in the dashboard navigation, or the browser's Back button to the Saved page. The address ends in /saved.
You should see: the page title **Saved properties**, and the one property you kept. You should not see a box that asks for a user id.
Privacy, in sponsor words: this page is this account's list.

### 6. Open More like this

Say: "Under each saved property, the app suggests a few similar listings, using the same search we already had."
Click or point: the **More like this** block under the saved property.
You should see: the heading **More like this** and up to three listing titles. If it is still loading, it says "Looking for similar listings…"; wait for it, and do not describe results that are not on screen. If it says "No similar listings yet.", say exactly that.
Privacy, in sponsor words: these suggestions are not another investor's saved list, and we did not add a second embedding column.

### 7. Second investor cannot see the first shortlist

Say: "Now the same app, but a different signed-in person."
Click: go to the dashboard and press **Sign out** (the control this app already has). Sign in as Investor B. Open Saved again.
You should see: Investor A's property is absent. B sees "You have not saved any properties yet." or B's own saves, which are not A's.
Privacy, in sponsor words: this is the proof. Hiding a button would not be enough. Each shortlist belongs to the signed-in account.

## Read-aloud check

- I can say this without opening a code file.
- Every beat maps to a path in the click map.
- No password, key, or .env value is in this file.
- I did not claim a new website, a new hosting project, a second embedding column, or a finished Production deploy.
