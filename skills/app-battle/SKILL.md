---
name: app-battle
description: Put two rival apps head to head with MobSI data, round by round, with a scorecard and a winner ready to share. Use for "X vs Y" questions about two mobile apps. For a deeper analysis or more than two apps, use app-teardown.
---

# App battle

Two apps, five rounds, one scorecard.

1. **Identify both apps in the same store.** Use their store links or ids. With only names, call `search_apps` with `text` and confirm if more than one app could be it. Comparing one app on Google Play with another on the App Store isn't fair, because the stores publish different counters. Users exist on Google Play only, so prefer it when both apps are there.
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
   | Love | Rating, if both have at least 1,000 ratings |
   | Reach | Countries where it has a chart position |
   | Loyalty | Estimated daily users divided by monthly users |

   A round is a tie when the numbers are within 5%, or when one of the apps has no data. Never fill a gap with a guess.

## The post

- `<App A> vs <App B>` and the final score.
- The scorecard: round, both numbers, winner.
- **The plot twist:** the one fact that goes against the final score.
- **Under the hood:** two or three SDKs that one uses and the other doesn't, and the countries where each one is strongest.
- A last line: `Source: MobSI, <date>. Users and audience are estimates.`

Keep it playful about the apps and fair to the people who make them. If the score is close, say so instead of inventing a knockout.
