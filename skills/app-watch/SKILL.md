---
name: app-watch
description: Follow apps, companies, SDKs or saved searches with MobSI Radar and summarize what changed. Use to set up monitoring of competitors or to answer "what's new" about apps the user follows.
---

# App watch

**Set it up (free).** `follow_in_radar` follows an app, a company or an SDK; `follow_search_in_radar` follows a search, so new apps that match it show up as changes. Check `list_radar_follows` and `list_radar_searches` first to avoid repeats. Changes count from the moment something is followed, so say that the first report will be empty.

**Report what changed.**

1. `get_radar_summary` is free: it counts the changes by kind and by followed thing. Start there. If nothing changed, say so and stop.
2. Opening changes is paid per change. Say how many there are and the cost, and suggest opening only the kinds that matter (`kinds`), such as `sdk_added`, `sdk_removed`, `price`, `installs_jump` or `removed`.
3. `list_radar_changes` opens them. Group them by app, put the ones with business impact first, and leave routine version updates for a single line at the end.

With `scope: "market"` both tools cover the biggest apps of each store without following them.

For a weekly report, use the same `since` in both calls and keep the date of the last report.
