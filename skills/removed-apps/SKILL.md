---
name: removed-apps
description: Find the big apps that were just removed from Google Play or the App Store with MobSI data, rank them by size and turn it into a post ready to share. Use when someone asks which popular apps disappeared, were removed or were taken down from a store.
---

# Removed apps

Find the biggest apps that are no longer in the store and tell the story without guessing why they left.

1. **Count them for free.** Call `get_radar_summary` with `scope: "market"` and a start date 7 days back. It covers the 10,000 biggest apps of each store, and the count adds up both stores. If `removed` is zero, say so and stop. You can ask for up to 90 days, but the record may not go back that far, so don't present the result as three months of removals.
2. **Say what it costs.** Opening removals is paid per change, and the ranking is one page of `search_apps`. Take the prices from `get_usage` (free), give the total and wait for a yes. If there are many, suggest a shorter period.
3. **Open only the removals**, with the same start date:

   ```json list_radar_changes
   {"scope": "market", "store": "playstore", "kinds": ["removed"], "since": "2026-01-01T00:00:00Z"}
   ```

4. **Rank them in one call.** Pass their ids (`entityId`), up to 100, to `search_apps`. This also confirms which ones are still out:

   ```json search_apps
   {"store": "playstore", "query": {"v": 1, "filters": [{"op": "appId", "values": ["com.example.one", "com.example.two"], "match": "exact"}, {"op": "published", "value": false}]}, "sort": "installs_desc"}
   ```

   An app that is missing from the result may be back in the store, which is common after a few days. Leave it out.
5. **Offer the smaller apps**, which Radar's market view leaves out. One more page of `search_apps` with `published: false` and a recent `updated` date finds them, but without the day they were removed. Say so if you include them.
6. **Look for a pattern**, such as several apps from one company or one category. It is often the best part of the story.

## The post

- A headline with the number of apps and their combined installs, using only the ones listed.
- Five to ten rows: app, company and its country if known, installs, estimated monthly users, day the removal was seen.
- With fewer than five apps, write a shorter post about the ones you have. Don't fill the list with old removals.
- The pattern, if there is one.
- A last line: `Source: MobSI (<exact name of every tool used>), <date>. The data shows that an app is no longer in the store, not who removed it or why.`

## Be fair

- Write "removed from Google Play" or "no longer on Google Play", never "banned" or "removed by Google". The developer may have taken it down.
- Never suggest malware, fraud or a policy violation as the reason, even if some reviews do. If the user wants the reason, search for a public statement and link it.
- The date is when the removal was seen, not when it happened.

Once the user has the result, save it with [publish-report](../publish-report/SKILL.md): it stays unpublished until they press Publish in its preview.
