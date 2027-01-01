---
name: sdk-market
description: Measure the market share and momentum of mobile SDKs with MobSI data - how many apps use each one, who is gaining, and which apps just added or dropped it. Use for SDK competitor analysis, developer-tool market research or finding churned customers of a competitor.
---

# SDK market

1. **Resolve names to ids (free)** with `search_sdks_catalog`, one store at a time. If a name matches several SDKs, ask which one.
2. **Compare.** `compare_sdks` puts two to four side by side: apps using each, overlap, and monthly adoption on Google Play. For a whole category, use `list_sdks` filtered by category.
3. **Look at momentum** (Google Play only): `get_sdk_adoption` for the months, `list_sdk_changes` for the apps. `removed` on a competitor's SDK is a list of its lost customers; `added` is what it is winning.
4. **Turn it into accounts.** When the user wants to act on it, search the apps with `search_apps` and the `sdk` filter, or take the ones from `list_sdk_changes`, and rank them by size.

When you report:

- Dates are when the change was detected, not when the app shipped it.
- A month marked `catchUp` also holds the changes of the gap before it, so leave it out of trends.
- Share is over the apps MobSI analyzed. Say so instead of calling it "the whole market".

Once the user has the result, save it with [publish-report](../publish-report/SKILL.md): it stays unpublished until they press Publish in its preview.
