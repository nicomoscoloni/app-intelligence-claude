---
name: app-teardown
description: Analyze a mobile app or compare it with its competitors using MobSI data - growth, audience, monetization, SDKs and the company behind it. Use for competitor research, due diligence or preparing a sales call.
---

# App teardown

1. **Identify the app.** Use its package name (Google Play) or numeric id (App Store) from the store URL. With only a name, call `search_apps` with `text`, and confirm when more than one app could be it.
2. **Read it once.** `get_app` has the listing, ratings, audience estimates, permissions, SDKs and ad networks. Its `revenueByMonth` and `publishers` show the estimated money from ads over time and the ad accounts it uses. Add only what the question needs:
   - growth: `get_app_downloads`
   - who uses it and where: `get_app_audience`
   - what users complain about: `search_reviews` (see [review-insights](../review-insights/SKILL.md))
   - the company: `get_company` with the app's `developer.id`
3. **Pick competitors with the user.** Suggest three to five: on Google Play, the similar apps in `get_app`; otherwise `search_apps` by category, sorted by monthly users. Then make the same calls for each, and say beforehand how many that is.
4. **Write the answer, not a data dump:**
   - one paragraph with what stands out
   - a comparison table: installs, monthly users, growth in the last 90 days, rating, ad revenue estimate, main SDKs
   - what this app has that the others lack, and the other way around

Say which numbers are estimates (users, revenue, audience) and which are store counters (installs, ratings, reviews). The App Store does not publish downloads, so its history is the review count. A missing value means "no data", never zero. End with the sources: MobSI and the exact name of every tool you called.

Once the user has the result, save it with [publish-report](../publish-report/SKILL.md): it stays unpublished until they press Publish in its preview.
