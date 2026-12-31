---
name: fastest-growing
description: Find which apps are gaining the most installs, or compare the growth of several rivals week by week, with MobSI data. Use for questions like "which app grew the most this week", "is X growing faster than Y" or "which AI app is winning". For a scorecard of two apps, use app-battle.
---

# Fastest growing

There are two ways to grow, and they give different winners. **Installs gained** favors giants, **percentage growth** favors small apps. Show both and say which one decides the ranking.

This works on Google Play. The App Store doesn't publish downloads, so there you can only compare reviews gained.

1. **Choose the apps.**
   - *A race between rivals:* confirm the ids with `search_apps` by `text`, with sort `relevance`. Similar names are easy to mix up: Grok and Grok Bot are two apps. Text also matches words that start alike, so check title and developer.
   - *The whole store:* MobSI can't sort by weekly installs, so build a list of candidates: the first pages by `installs_desc`, plus the top free charts of several countries.

     ```json search_apps
     {"store": "playstore", "query": {"v": 1, "filters": [{"op": "ranking", "country": "US", "chart": "top_free", "category": "APPLICATION", "top": 30}, {"op": "published", "value": true}]}, "sort": "ranking_asc"}
     ```

2. **Say what it costs.** Each app is one `get_app_downloads` call, so a list of 100 apps is 100 paid calls. Take the price from `get_usage` (free), suggest 5 to 10 rivals or 20 to 30 candidates, and wait for a yes.
3. **Read the counter of each app:**

   ```json get_app_downloads
   {"store": "playstore", "app": {"bundleId": "com.example.app"}}
   ```

4. **Measure the same dates for all.** With `daily`, take the last day that every app has and the reading 7 days before:
   - gained = last total − first total
   - growth = gained ÷ first total
   - the same for the week before, to see if it speeds up or slows down

## Traps in the counter

- **Stuck days.** Google Play sometimes repeats the same total for a day or more and then catches up. If the first or last day of the week repeats the day before, move the window for every app, or say that the week includes a catch-up.
- **Missing readings.** `total: null` is no reading. An app read for the first time in months seems to gain millions in a week: drop it. Never fill a gap with zero.
- **Jumps that aren't downloads.** `adjustments` lists them. `monthly.gained` already leaves them out, `daily` doesn't.
- **Preinstalled apps.** System apps from Google and phone makers grow with every phone sold. Leave them out, or mark them: Gemini isn't chosen the way ChatGPT is.
- **The current month is partial.** Compare it per day, not as a total.
- **More installs isn't acceleration.** An app can add more than last week and grow less in percentage.

## Compare launches fairly

A new app against an old one says little. Line them up by age: total installs on day 7, 14 or 24 since the release date in `markers`. Before you conclude, check what the counter can't show: launched in a few countries, invitation only, or used without the app, through the web or messages. Search the web for that and link the source.

## The answer

- A table: app, total installs, gained in the week, growth, week before, and chart position or rating if you have them.
- One line for each way of winning: who gained the most and who grew the fastest.
- For the whole store, say how many apps you compared and that one could be missing.
- A last line: `Source: MobSI (<exact name of every tool used>), Google Play, <first day> to <last day>. Installs are worldwide.`

Don't explain growth with ads or a campaign unless a source says so.

Once the user has the result, save it with [publish-report](../publish-report/SKILL.md): it stays unpublished until they press Publish in its preview.
