---
name: breakout-hits
description: Find brand-new apps and games that are already in the top charts with MobSI data, and turn it into a post ready to share. Use when someone asks for new hits, breakout apps, or which new games or apps are already in the top charts.
---

# Breakout hits

Find the apps that went from launch to the top charts in weeks.

1. **Set the frame.** Default to games released in the last 60 days, in the top free chart of Google Play in the United States. Say so and let the user change it. `list_filter_options` (free) has the charts, countries and categories.
2. **Say what it costs.** Each chart is one page of `search_apps`. Take the price from `get_usage` (free) and wait for a yes. More countries or charts mean more pages.
3. **Read the chart with a release date**, using the first day of the period in `from`:

   ```json search_apps
   {"store": "playstore", "query": {"v": 1, "filters": [{"op": "ranking", "country": "US", "chart": "top_free", "category": "GAME", "top": 200}, {"op": "released", "from": "2026-01-01"}]}, "sort": "ranking_asc"}
   ```

   If there are fewer than three results, offer 120 days or another chart instead of filling the list with older apps.
4. **Find out who is behind the best one or two**, if the user wants to go deeper. `get_app` shows the listing, SDKs and chart positions in other countries. `get_app_downloads` shows its growth. Give the cost first.

## The post

- A headline with the most striking launch, such as its age in days and its position.
- Five to ten rows: chart position, app, company and its country if known, days since release, installs worldwide, rating.
- One line on what stands out: a company with two hits, a repeated theme, a country that dominates.
- A last line: `Source: MobSI (<exact name of every tool used>), <date>. Latest reading of the chart: <store, country, chart, category>.`

## Be accurate

- This is a snapshot of the chart, so don't say an app is climbing or falling. To see its growth, use [fastest-growing](../fastest-growing/SKILL.md).
- A release date can belong to a relaunch or a test in a few countries. If an app has far more installs than its age explains, mention it.
- Don't say that an app bought its installs. The data doesn't show it.

Once the user has the result, save it with [publish-report](../publish-report/SKILL.md): it stays unpublished until they press Publish in its preview.
