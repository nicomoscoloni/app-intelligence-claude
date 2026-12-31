---
name: top-earners
description: Rank the apps that make the most money in a niche, such as short dramas, AI companions or sleep sounds, with MobSI data, and turn it into a post ready to share. Use when someone asks which apps in a niche or category make the most money.
---

# Top earners

Answer "which apps make the most money in this niche?" with a ranking people want to share, and be honest about what the numbers cover.

MobSI's money estimate counts **ads only**. Many apps, short dramas included, live on purchases and subscriptions, so rank them with the store's own top grossing chart and use the estimate as a second signal. The estimates of money and users exist on Google Play only.

1. **Pin down the niche.** Default to Google Play and the United States, and say so. Call `list_filter_options` (free) for the store's categories and sorts, and `get_usage` (free) for the balance and prices.
2. **Say what it costs.** The ranking takes two pages of `search_apps`. Give the total and wait for a yes.
3. **Look for the niche in the top grossing chart** of its category, with sort `ranking_asc`:

   ```json search_apps
   {"store": "playstore", "query": {"v": 1, "text": "drama", "filters": [{"op": "ranking", "country": "US", "chart": "top_grossing", "category": "ENTERTAINMENT", "top": 100}, {"op": "published", "value": true}]}, "sort": "ranking_asc"}
   ```

   A page holds 30 apps. If `total` is higher, the list is cut: follow `nextCursor` only if the user agrees to pay for another page.
4. **Look for it in the whole store**, sorted by the estimate:

   ```json search_apps
   {"store": "playstore", "query": {"v": 1, "text": "drama", "filters": [{"op": "published", "value": true}]}, "sort": "revenue_desc"}
   ```

   Text only matches the app title and the developer name, so it misses apps with other names. If the user names one that is missing, look it up too.
5. **Keep only the apps that belong.** Judge by title and developer, drop the rest and list any you aren't sure about. Put first the apps in the top grossing chart, in chart order, and then the others by the estimate. Never add the two signals together.
6. **Compare figures read on the same day.** MobSI updates them, so don't mix this list with one from another date.

## The post

- A headline with the most surprising true fact.
- Five to ten rows: position, app, company and its country if known, top grossing position, estimated monthly money from ads, estimated monthly users.
- One line on what the winners have in common, only if the data shows it.
- A last line: `Source: MobSI (<exact name of every tool used>), <date>. Money from ads and users are worldwide estimates. Purchases and subscriptions are not included.`

A missing value is "no data", never zero. Don't call an app the top earner on the estimate alone: say "top by estimated money from ads".

Once the user has the result, save it with [publish-report](../publish-report/SKILL.md): it stays unpublished until they press Publish in its preview.
