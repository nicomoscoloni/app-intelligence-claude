---
name: app-battle
description: Put two rival apps head to head with MobSI data, round by round, with a scorecard and a winner ready to share. Use for "X vs Y" questions about two mobile apps. For a deeper analysis or more than two apps, use app-teardown.
---

# App battle

Two apps, five rounds, one scorecard. The numbers are worldwide unless a round names a country.

1. **Identify both apps in the same store.** Use their store links or ids. With only names, call `search_apps` with `text` and confirm if more than one app could be it. Rivals can have several apps with similar names, such as Grok and Grok Bot, so say which one you compare. Comparing one app on Google Play with another on the App Store isn't fair, because the stores publish different counters. Users exist on Google Play only, so prefer it when both apps are there.
2. **Say what it costs.** The battle takes `get_app`, `get_app_downloads` and `get_app_audience` for each app, six calls. Take the prices from `get_usage` (free) and wait for a yes. Without the audience round it is four calls.
3. **Make the same calls for both**, for example:

   ```json get_app
   {"store": "playstore", "app": {"bundleId": "com.example.app"}}
   ```

4. **Score the rounds.** Each one goes to the app with the better number:

   | Round | What decides it |
   | --- | --- |
   | Size | Estimated monthly users |
   | Momentum | Installs gained in the last 30 days, or reviews on the App Store |
   | Love | Rating, if both have at least 1,000 ratings. A difference under 0.1 stars is a tie |
   | Reach | Distinct countries in `rankings.top` |
   | Money | Best top grossing position in the same country and category, using a country where both appear |

   Size, Momentum and Reach are a tie within 5%. A round without data for both apps doesn't count: write "no data" and score the others. Never fill a gap with a guess.

   For Momentum, use the same dates for both apps, and check that the first and last day aren't a repeat of the day before: Google Play's counter gets stuck and catches up later. If one app is only months old, add how many installs the other had at the same age, when the history goes back that far.

## The post

- `<App A> vs <App B>` and the final score.
- The scorecard: round, both numbers, winner.
- **The plot twist:** the one fact that goes against the final score.
- **Under the hood:** two or three SDKs that one uses and the other doesn't, and the countries where each one is strongest. If an app's audience comes back `empty`, use its best chart positions and say so.
- A last line: `Source: MobSI (<exact name of every tool used>), <date>. Users and audience are estimates.`

Keep it playful about the apps and fair to the people who make them. If the score is close, say so instead of inventing a knockout.

Once the user has the result, save it with [publish-report](../publish-report/SKILL.md): it stays unpublished until they press Publish in its preview.
