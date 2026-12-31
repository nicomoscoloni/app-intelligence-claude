---
name: transferred-apps
description: Find apps that moved from one developer account to another on Google Play or the App Store with MobSI data, a sign that they may have been sold. Use for questions like "which apps were sold last week", "who is buying apps", "did this app change owner" or to track app acquisitions.
---

# Transferred apps

When an app is sold, it usually moves to the buyer's account and its developer id changes. MobSI Radar records that change as the kind `company`, with the id before and after. A transfer is a lead, not a sale: many are moves between accounts of the same group.

1. **Count them for free.** Call `get_radar_summary` with `scope: "market"` and a start date 7 days back, and read `company`. The count adds up both stores. If it is zero, say so and offer a longer period, up to 90 days.
2. **Say what it costs.** Opening the changes is paid per change, and the size of the apps is one page of `search_apps` per store. Take the prices from `get_usage` (free), give the total and wait for a yes.
3. **Open only the transfers.** Add `store` for one store, and follow `nextCursor` if there are more than 50:

   ```json list_radar_changes
   {"scope": "market", "kinds": ["company"], "since": "2026-01-01T00:00:00Z"}
   ```

   Each one has the app (`entityId`, `entityName`), the old account (`before`, `beforeName`), the new one (`after`, `afterName`) and when it was seen.
4. **Add the size.** Pass the ids to `search_apps`, one call per store. The numeric ids of the App Store work too:

   ```json search_apps
   {"store": "playstore", "query": {"v": 1, "filters": [{"op": "appId", "values": ["com.example.one", "com.example.two"], "match": "exact"}]}, "sort": "installs_desc"}
   ```

5. **Sort each transfer into a group**, using the table below.
6. **Look for proof of the biggest ones.** Search the web for the app with both names and link any announcement. Without one, say that no announcement was found.

## Sale, reorganization or new name

| What you see | What it suggests |
| --- | --- |
| Unrelated names, and the new account has apps from other makers | Possible sale |
| Several apps go from one account to the same buyer | Possible sale of a portfolio, or a merger |
| A company takes back an app from the agency or studio that published it | Change of publisher, not a sale |
| Both names share a brand, such as "OLX Group" and "OLX Classifieds" | Reorganization |
| Almost the same name with a small change, on Google Play | Probably a new name. Some Google Play ids are the name itself, such as `Example+Games`, so renaming the account changes the id |
| The app goes to another account and comes back in days | A temporary move. Count it once, or leave it out |

For the ones that matter, two paid calls help:

- `get_company` with the old and the new id: country, number of apps and size. The old account may no longer exist.
- `get_app`: if `publishers` has an AdMob account inside the app, look at who else uses it with [ad-accounts](../ad-accounts/SKILL.md). The same account in apps of both developers suggests one group. Soon after a sale the app may still carry the seller's account, so it isn't proof.

## Limits to mention

- Radar's market view covers the 10,000 biggest apps of each store. Transfers of smaller apps don't appear.
- Selling the whole company doesn't change the account, so those sales don't show up here.
- The date is when the change was seen. The transfer happened between `previousSeenAt` and `seenAt`. When `previousSeenAt` is missing, it could be earlier.
- The record starts later in the App Store than in Google Play, so in long periods don't compare the two.

**To watch smaller apps or a possible buyer**, use `follow_in_radar` with the app or the company (free). From then on, ask `list_radar_changes` without `scope`: `company` shows an app that changes account, and `app_added` and `app_removed` show what a company gains or loses. A new app in an account can also be a launch, so check its release date.

## The answer

- A headline with the number of transfers and the biggest one.
- A table: app, store, from, to, installs (or ratings on the App Store), date seen, reading (possible sale, reorganization, new name, unclear) and announcement if there is one.
- What stands out, such as one buyer with several apps.
- A last line: `Source: MobSI (<exact name of every tool used>), <first day> to <last day>. A change of developer account doesn't prove a sale.`

Write "moved to" or "changed developer account". Use "sold" or "acquired" only with a public source, and never give a price that nobody published.

Once the user has the result, save it with [publish-report](../publish-report/SKILL.md): it stays unpublished until they press Publish in its preview.
