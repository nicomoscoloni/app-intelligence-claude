---
name: aso-report
description: App store optimization report of one app with MobSI data - exact positions in the store searches MobSI follows and in the charts, next to its rivals, how many apps compete for the same title words, and what to change in the listing. Use for questions about ASO, keywords, search or chart positions, or the title and description of an app. For the full picture of an app, use my-app-report.
---

# ASO report

The user gives an app id or a store link and learns where it appears, who is above it and what to change in its listing. Everything comes from MobSI.

## 1. Read the listing

Say what the calls cost (`get_usage` is free) and wait for a yes. Then call `get_app` for the app. Take from it the title, `summary`, `description`, category, `rankings` and `keywords`. If either of the last two is `null`, the app wasn't found in any chart or search that MobSI follows. That is a result, not an error.

Look for the same app in the other store with the `title` filter. On the App Store, use the `trackId` of the result in `get_app`.

The title and the text usually come in English, even for an app written for another language. Tell the user, and ask for the local listing if it matters.

## 2. Choose the rivals and the countries

Take four or five rivals from the category, by users, with the main word of the title:

```json search_apps
{"store": "playstore", "query": {"v": 1, "filters": [{"op": "published", "value": true}, {"op": "category", "include": ["ENTERTAINMENT", "VIDEO_PLAYERS"]}, {"op": "title", "values": ["anime", "animes"]}]}, "sort": "mau_desc"}
```

Take the countries from `get_app_audience`, up to four. If it is empty, use the ones in `rankings`, or ask.

## 3. Positions in the store search

`list_keywords` (free, Google Play only) says which words MobSI follows in each country, about fifty. Read the list of each country and keep the words that a user of this app would write. Look for the word in the language of the country.

For each one, ask for the app and its rivals together. `keyword_asc` puts the best position first, and `rank` is the exact position:

```json search_apps
{"store": "playstore", "query": {"v": 1, "filters": [{"op": "keyword", "keyword": "asistente de ia", "country": "ES", "top": 50}, {"op": "appId", "match": "exact", "values": ["com.example.app", "com.example.rival"]}]}, "sort": "keyword_asc"}
```

With the `appId` filter you pay only for the apps that you compare. Without it, you get the whole list of the search.

- An app that isn't in the answer isn't among the results that MobSI read, up to 50. Don't write that it doesn't appear in the store.
- If no word fits the app, say so and name the words that are missing. Don't fill the table with words that have nothing to do with it.
- Never present the order of a `text` or `title` search as the position in the store. MobSI orders those by likeness or by users.

## 4. Positions in the charts

It works for both stores. Use the category of the app and `top_free`, and `top_grossing` if it sells something:

```json search_apps
{"store": "playstore", "query": {"v": 1, "filters": [{"op": "ranking", "country": "AR", "chart": "top_free", "category": "PRODUCTIVITY", "top": 200}, {"op": "appId", "match": "exact", "values": ["com.example.app", "com.example.rival"]}]}, "sort": "ranking_asc"}
```

`top` goes up to 200 on Google Play and 100 on the App Store. If the app isn't there, write "outside the first 200". To see which apps of the niche do get in, change `appId` for a `title` filter.

## 5. Competition for the words

For each important word of the title, and for the ones the user is thinking of adding, the `title` filter gives in `total` how many apps use it. Ordered by `mau_desc`, it shows who has the users. Say:

- how many apps use it, and the place of the app among them **by users**
- whether the ones on top are giants or apps of its size
- other apps with the same name, which can confuse people

A word with few apps isn't always a good one: maybe nobody searches for it. MobSI doesn't have the search volume, so say it. Prefer words that rivals with users already have in their title.

The `description` filter does the same for the whole text. `title` has no typo tolerance, so include the plural and the words of the local language.

`availableIn` shows if an app is offered in a country, but it has no data for some apps. If an app is missing there, don't say that it isn't available.

## 6. The report

Write it in the user's language, with the main finding first:

1. **Summary** in two sentences.
2. **Search:** one row per word and country, one column per app, with exact positions.
3. **Charts:** one row per country and chart, one column per app.
4. **Words of the title:** apps that use each one, the place of the app by users, and who is on top.
5. **The listing:** length of the title, words that are missing, mistakes in the text, and the differences with the other store. Google Play allows 30 characters in the title and 80 in the short description. The App Store allows 30 in the name and 30 in the subtitle.
6. **What to change:** three actions, in order. Give one or two titles ready to copy, with their number of characters. Only use words that are true for the app, and no brands of others.
7. **What is missing:** words that MobSI doesn't follow, and data without an answer.

End with `Source: MobSI, <date>. Users are estimates.` and what the calls cost.

If the user wants a word that MobSI doesn't follow and you can open web pages, offer to read the public search of Google Play as [my-app-report](../my-app-report/SKILL.md) explains. Put those positions in another table with their source.

Then offer to follow the positions. `follow_search_in_radar` (free) with a `keyword` or `ranking` filter records each day which apps enter or leave those positions. See [app-watch](../app-watch/SKILL.md).
