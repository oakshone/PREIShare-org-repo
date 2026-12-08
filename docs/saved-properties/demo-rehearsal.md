# Saved Properties demo rehearsal

## Where I rehearsed

- Date: 2026-12-07
- Branch: feature/saved-properties
- Script followed: docs/saved-properties/demo-script.md
- Place: local development server only
- Local address I opened: http://localhost:3000
- This was not the Production URL and not a Preview URL.
- Test investor label (no password): my own account, signed in with my personal email (address not written here). Not a separate test investor account.

## Steps I followed

### Script step: 1. Sign in as Investor A

- What the script told me to do: open `/saved` while signed out, sign in on the **Sponsor sign in** page as Investor A, and land on **Saved properties**.
- What I did: signed in with my own account. Whether I started from `/saved`: not observed.
- What I saw (heading, button, list, or error text): after signing in I went straight to the **Home overview** page.
- Result: worked (signed in). Landing page differed from the script (see Mismatches).

### Script step: 2. Save a property from a card

- What the script told me to do: in the dashboard, open **Listings** and press **Save** on one card; expect the known-gap failure message.
- What I did: pressed **Save** on a card on the **Listings** page.
- What I saw (heading, button, list, or error text): what the script describes for this step (the failure message for the known gap). Exact wording on screen: not observed.
- Result: worked as the script expects (Save on listing cards is a known gap and does not save)

### Script step: 3. Show the same control on search results

- What the script told me to do: press **Search properties**, type the demo phrase, press **Search**, then press **Save** on two results.
- What I did: opened the property search, searched for the word "cabin", and saved one result: "Sunny Hilltop Cabin".
- What I saw (heading, button, list, or error text): a list of search results for "cabin". How many results, and the button's label change after saving: not observed.
- Result: worked (search returned results; the save showed up on the Saved page in step 5). Saving a second result: not observed.

### Script step: 4. Remove one

- What the script told me to do: on the search results, press **Saved** on a second result I saved; see **Removing…**, then **Save**.
- What I did: first looked for a remove button and did not find one. Then I opened the search page (by typing its address, since the menu has no Search link), searched "cabin" again, pressed **Save** on "Sunny Hilltop Cabin" (the button showed **Save** even though it was already saved), and it switched to **Saved**. I pressed **Saved**.
- What I saw (heading, button, list, or error text): **Removing…**, then **Save**. On my Saved page the cabin was gone and it showed "You have not saved any properties yet."
- Result: worked

### Script step: 5. Open Saved

- What the script told me to do: click **Saved** in the navigation; see **Saved properties** and the property I kept.
- What I did: went to the **Saved** tab.
- What I saw (heading, button, list, or error text): my saved property, "Sunny Hilltop Cabin". The page heading: not observed.
- Result: worked

### Script step: 6. Open More like this

- What the script told me to do: point at the **More like this** block under the saved property.
- What I did: looked at the saved property on the Saved page.
- What I saw (heading, button, list, or error text): similar listings shown with my saved cabin. Their titles and how many: not observed.
- Result: worked

### Script step: 7. Second investor cannot see the first shortlist

- What the script told me to do: sign out, sign in as Investor B, open Saved, and check that Investor A's property is absent.
- What I did: signed in on my other account and opened the Saved page.
- What I saw (heading, button, list, or error text): the same Saved page as on my personal account, but without "Sunny Hilltop Cabin". The exact text on the page: not observed.
- Result: worked (the other account did not see my personal account's save)

### Signed-out visit to /saved

- What I did: first try: opened the `/saved` path; whether I was signed out and the full address: not observed. Re-check: opened `/saved` in an incognito (private) window, so signed out.
- Where I landed: first try: a page that said "not found". Re-check: the **Sponsor sign in** page.
- What I saw: first try: "not found". Re-check: **Sponsor sign in**.
- Result: worked on the re-check in a private window. The first "not found" is not explained.

## Mismatches with the script

- I signed in with my own account, not a separate Investor A test account as the script's "People in the demo" section describes.
- Step 1: the script expects landing on **Saved properties** (because it starts from `/saved`). I landed on **Home overview** instead, most likely because I signed in directly rather than starting from `/saved`; where I started: not observed.
- I clicked every link in the dashboard navigation. This is not a script step on its own; what each page showed: not observed.
- Step 3: I saved one result, not two.
- Signed-out visit: my first try at the `/saved` path showed "not found" instead of the sign-in page. Whether I was signed out and which address I used that time: not observed. A re-check in an incognito window went to **Sponsor sign in** as the script expects. The first "not found" is not explained.
- Step 4: there is no remove button on the Saved page, so at first I could not find how to remove. The script's way worked: press **Saved** on the search result. The script saves two results and removes the second; I saved and removed the same one.
- Step 4: after a new search the cabin's button showed **Save**, not **Saved**, even though it was saved. Pressing it did not make a second copy; it switched to **Saved**.
- Getting to search: the menu has no Search link, and the Saved page only shows **Search properties** when the list is empty, so I typed the search page's address.

## Privacy note

- Second test account available: yes (my other account)
- What I tried: after saving "Sunny Hilltop Cabin" on my personal account, I signed in on my other account and opened the Saved page.
- What I saw: the second account saw the same Saved page but without "Sunny Hilltop Cabin". It did not see the first account's save.

## What I will tell the sponsor

On my own computer, running the feature branch, I signed in, searched for "cabin", saved "Sunny Hilltop Cabin", and it appeared on my Saved page with similar listings underneath. When I signed in on a second account, its Saved page did not show that cabin. Opening `/saved` while signed out in a private window sent me to the sign-in page, though my first try at that address showed "not found" and I don't know why yet. Save on the sponsor's own listing cards failed as expected (a known gap). Removing works by pressing **Saved** again on the search results, and the cabin then left my Saved page, but there is no remove button on the Saved page itself and the search page has no link in the menu, so both are easy to miss.

## Honesty check

I wrote the facts from the screen first. These sentences match what I saw. I removed any sentence an agent added that I did not observe. No password, API key, or .env value is in this file.
