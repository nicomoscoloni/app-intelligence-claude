---
name: app-ideas
description: Find profitable kinds of apps that a small team could build, and where new apps are still getting in, with MobSI data. Use for questions like "which apps that make money are easy to replicate", "what app should I build" or "which new apps are already making money".
---

# App ideas

An app that makes money isn't an opportunity by itself. Look for three things together: **it earns, it is simple to build, and apps launched recently are earning too**. The third one is what most lists miss.

"Replicate" means your own app for the same need. Never copy a name, art, text or code, and remember that Google Play rejects apps that only repeat what others already offer.

The estimate of money exists on Google Play and counts **ads only**, not purchases or subscriptions.

1. **Set the frame.** Ask what the user can build and whether they can pay for installs, only if it changes the answer. Assume a small team and say so.
2. **Say what it costs.** Take the price of `search_apps` from `get_usage` (free). Start with two or three pages, give the total and wait for a yes. Covering every app above a figure can take 20 pages.
3. **See what earns:**

   ```json search_apps
   {"store": "playstore", "query": {"v": 1, "filters": [{"op": "published", "value": true}, {"op": "revenue", "min": 100000}, {"op": "category", "include": ["TOOLS", "PRODUCTIVITY"]}]}, "sort": "revenue_desc"}
   ```

4. **Keep the simple ones.** This is your judgment, so say it is. Leave out apps that depend on a brand, licensed content or music, a network of users, costly servers or a lot of paid installs.
5. **Test each niche with newcomers.** Search the niche with a release date in the last 12 to 18 months:

   ```json search_apps
   {"store": "playstore", "query": {"v": 1, "text": "pdf", "filters": [{"op": "published", "value": true}, {"op": "released", "from": "2026-01-01"}, {"op": "revenue", "min": 10000}]}, "sort": "revenue_desc"}
   ```

   `total` tells how many got in. Many newcomers mean an open door and a lot of competition. None means the winners are old and hard to move.
6. **Check the two or three finalists** with `get_app` (`revenueByMonth`, SDKs, countries where it ranks) and `get_app_downloads`. Give the cost first.
7. **Find the gap.** Read the complaints about the leaders with [review-insights](../review-insights/SKILL.md). What users hate about the big one is your difference.

## When the question is about new apps with traction

Use `released` with a recent date and sort by `revenue_desc`, then open the best ones. Trust the growth more when **installs rise too**: they are the store's counter, while money can also rise because each user earns more. Say which of the two is growing. The launch month is partial, so don't publish "48x" without saying it.

## Compare the money well

- Compare apps read on the same day. MobSI updates its figures, so the difference between two days isn't always growth. For the evolution of one app, use its `revenueByMonth`.
- Divide the money by the monthly users to see which kinds of app earn more from each one, and look at `monetization.cpm` and the countries of the audience to understand why.

## The answer

- Start with one recommendation and why.
- A table: kind of app, a big one and its money, the best newcomer and its money, how many newcomers pass your minimum, difficulty.
- What you would avoid, and why.
- The limits: ads only, estimates, and what it costs to get users isn't included.

Once the user has the result, save it with [publish-report](../publish-report/SKILL.md): it stays unpublished until they press Publish in its preview.
