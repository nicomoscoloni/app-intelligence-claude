---
name: ad-accounts
description: Find which apps and developers share an ad account, such as an AdMob publisher id, with MobSI data. Use to look up a pub- or ca-app-pub- id, to find the other apps of the people behind an app, to group apps by ad account, or to find apps with a test or invalid AdMob id.
---

# Ad accounts

Developers can publish under several names, but they often get paid in the same ad account. That makes the account a good way to find related apps.

1. **Get the account.**
   - *From an id:* `search_publishers` takes any form of it, `pub-…`, `ca-app-pub-…~…`, an ad unit id or only the digits.
   - *From a name:* the same tool with the name of the company.
   - *From an app:* `get_app` has `publishers.admobAppId`, the app's own AdMob id, and `publishers.items`, every account linked to it.

   ```json search_publishers
   {"store": "playstore", "query": {"v": 1, "text": "pub-1234567890123456"}}
   ```

2. **See who is behind it** with `get_publisher`: total apps, the companies with the most apps and the main categories.
3. **List its apps.** Take the prices from `get_usage` (free), say how many pages `total` means and wait for a yes:

   ```json search_apps
   {"store": "playstore", "query": {"v": 1, "filters": [{"op": "publisher", "include": ["google:pub-1234567890123456"]}, {"op": "published", "value": true}]}, "sort": "installs_desc"}
   ```

## In the app or only declared

This is the difference that matters most. In `get_app`, each account says where it was found:

- `inApp: true`: the id is inside the app. Strong evidence that the app gets paid there.
- `onSite: true` alone: the developer only lists it in their app-ads.txt. It can be a partner, an intermediary or a leftover. One app can list dozens of accounts this way.

`search_apps` with `publisher` mixes both. Before you say that an app belongs to an account, confirm the ones that matter with `get_app` (one paid call each) and keep the rest apart as "declared only".

An account used by many companies, 20 or more, is usually an ad network or an intermediary, not an owner. Leave those out with a `max` on the `companies` filter.

## Other questions it answers

- **Who earns the most by account.** There is no such ranking. Take the top apps by `revenue_desc`, group them by the account inside each one and add them up. The sums are minimums, they are estimates, and they cover all the app's ads, not only that network.
- **Apps with AdMob badly set up** (Google Play). `admobAppIdKind` with `test` finds apps that ship Google's sample id and `invalid` finds empty or placeholder ids. Neither earns through Google, so they are good leads for ad companies.

  ```json search_apps
  {"store": "playstore", "query": {"v": 1, "filters": [{"op": "admobAppIdKind", "values": ["test", "invalid"]}, {"op": "published", "value": true}]}, "sort": "mau_desc"}
  ```

## The answer

- The account: id, public name if it has one, number of apps and developers.
- A table by developer, and another by app: app, developer, installs, in the app or only declared.
- What it suggests, with the right words: sharing an account **suggests** the same owner or a partner that handles the ads. It doesn't prove it. Look for a second sign, such as package names with the same prefix.

These ids are public, inside the apps and in app-ads.txt. Use them to understand companies, not to look for private data about a person.

Once the user has the result, save it with [publish-report](../publish-report/SKILL.md): it stays unpublished until they press Publish in its preview.
