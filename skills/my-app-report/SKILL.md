---
name: my-app-report
description: Full report of one app from its id or store link with MobSI data - release date, updates per quarter, downloads, main competitors, audience, reviews, rankings, position in the store search for its name and keywords, money and SDKs - ending in what to do next. Use when someone gives an app id and wants to know everything about it, how it is doing or who it competes with. To research apps that aren't theirs around one specific question, use app-teardown.
---

# My app report

The user gives an app id or a store link, and gets the whole picture with the numbers crossed, not a list of fields.

**Every fact comes from MobSI.** Don't open store pages, search the web or use another tool to fill a gap. If MobSI doesn't have something, write that it is missing. Keep a note of each tool you call, what for and how many times.

## 1. Start with the app

A package name such as `com.example.app` is Google Play, and a number is the App Store. The user already asked for the report, so say what this first call costs (`get_usage` is free) and make it:

```json get_app
{"store": "playstore", "app": {"bundleId": "com.example.app"}}
```

## 2. Choose the competitors and agree on the cost

Suggest four or five and let the user change them. Mix two kinds:

- **Direct:** the same need. Search the main words of the title with `search_apps`, by `mau_desc` and with the app's category. Without the category, the search also brings words that look alike, such as "animal" for "anime". Look at `relatedApps` too, but it often has apps that don't compete.
- **For the same audience:** bigger apps around it in its best chart. Use the country and category where it ranks highest. If `rankings` is `null`, skip the chart and choose the biggest ones from the search.

```json search_apps
{"store": "playstore", "query": {"v": 1, "text": "anime", "filters": [{"op": "published", "value": true}, {"op": "category", "include": ["ENTERTAINMENT", "VIDEO_PLAYERS"]}]}, "sort": "mau_desc"}
```

Prefer rivals with users in the same countries or the same language, and include one launched in the last year if there is one. A giant of the category is a reference, not the rival to beat.

Leave out the developer's other apps, or show them apart. Skip copies with almost no installs.

Then give the total and wait for a yes. For each app, the app itself included: `get_app`, `get_app_downloads` and `get_app_audience`. For the reviews: about ten pages for the main app and one for each competitor. Updates per quarter take one more search of reviews per month. Reviews are charged one by one, so a full page of 50 is among the most expensive calls: take the price from `get_usage`. Offer a short version without the last two. Before giving the total, ask for the reviews of the main app from the last few days: if `total` is 0 even for a longer period, take the reviews and the updates out of the plan.

## 3. Get the data

**Downloads.** `get_app_downloads` for all. Compare installs **per day** in the current month with the same month a year ago, because the month is partial and there are seasons. Add the installs per day of each quarter. Use `gained`, which already leaves out the corrections of the store listed in `adjustments`. If a rival has less than a year of data, say since when instead of giving a yearly change. On the App Store the counter is reviews, so say it.

**Releases and updates.** `released` and `updated` come in `get_app`. MobSI has no list of past versions, but each review says the version of the app. Read the last days of each month and take the highest version. Use a shorter window if the app gets many reviews:

```json search_reviews
{"store": "playstore", "app": {"bundleId": "com.example.app"}, "since": "2026-01-30", "until": "2026-01-31", "sort": "newest"}
```

- If the numbers go one by one, such as 3.64, 3.65 and 3.66, the updates of a quarter are the last number minus the one at the end of the quarter before. Say it is worked out from the version numbers.
- If they jump, count the different new versions you saw and write "at least".
- Ignore old versions in recent reviews: they are people who didn't update.
- Without reviews, give only the release date and the last update.
- If `released` is `null`, write "no data". The first day in the downloads history is when MobSI began to follow the app, not its release.
- To get the exact dates from now on, offer to follow the app with `follow_in_radar` (free), which records each `version`.

**Audience.** `get_app_audience`: countries, gender, age and device. In apps for children it probably describes the owner of the phone. `status: "empty"` is no data, and `low_data` in `notes` means a small sample.

**Reviews.** Follow [review-insights](../review-insights/SKILL.md) for the last six months:

- the share of 1 and 2 stars in each quarter, from `breakdown`
- the main complaints, with how many of the critical reviews mention each one
- how many the developer answered
- complaints about money, such as a purchase that doesn't work, even if they are few

If `total` is 0, MobSI has no written reviews of that app, even if it has thousands of ratings. Use `histogram` for the share of 1 star and compare it with the rivals, and `ratingsGained` for the pace.

**Position in the store search.** Show where the app and each rival appear when someone searches. Choose the words before looking at the results:

- the **name** of the app and the name of each rival
- five to eight searches **without a brand**, in the language of the country: what the app is ("ai assistant") and the tasks its listing promises ("schedule messages")

Do it in the one to three countries that matter most to the app. `search_apps` with the `keyword` filter reads the search of either store for **any keyword**, names of apps included. With the `keyword_asc` sort, `rank` is the exact position of the app and its rivals in one call:

```json search_apps
{"store": "playstore", "query": {"v": 1, "filters": [{"op": "keyword", "keyword": "asistente de ia", "country": "ES"}, {"op": "appId", "match": "exact", "values": ["com.example.app", "com.example.rival"]}]}, "sort": "keyword_asc"}
```

Each word and country is one call, so include them in the total before asking for a yes. `list_keywords` gives ideas of words: free, the ones that MobSI reads every day, and with `"source": "store"` (paid), what the search box of the store suggests for the start of a word.

Then:

- Look up every app in the same list, so one search gives the position of all of them.
- If an app isn't there, write "not in the first N", with the number of apps in `keywordSearches`. It isn't "doesn't appear".
- Say the date, the country and the store. It is one reading: the order changes by day and by person.
- For the name of the app, say whether it comes first and who comes right after it. An app with a similar name or a rival there takes people who were looking for this one.
- For the way it moved, `get_app` with `keywords` brings the days that somebody read each word. To have every day, offer to follow the word with `follow_in_radar`, which uses credits every day.

**Position in the charts.** The `ranking` filter with the `ranking_asc` sort does the same with the charts of both stores. For titles, words and what to change in the listing, use [aso-report](../aso-report/SKILL.md).

**The rest is already in `get_app`:** best chart positions, `revenueByMonth`, prices, SDKs and ad networks. Compare the SDKs only when they explain something, such as a rival without ads.

## 4. Cross the numbers

This is what makes the report useful. Look for:

- **Downloads and updates:** did a quarter with more updates bring more installs? Say that they happened together, not that one caused the other.
- **Updates and reviews:** did complaints start after a version? The reviews have the version and the date.
- **Ads and reviews:** if people complain about ads, do the rivals that grow have ads?
- **Audience and charts:** countries with many users and a poor position, or the opposite.
- **Search and listing:** which promises of the listing don't bring the app up when someone searches for them? Are its rivals there, or is the place free for all of them?
- **Money and downloads:** is it earning more from fewer people, or the other way around?
- **Money per user:** `revenue` for each 1,000 monthly users, next to the rivals. It shows if the gap is in the users or in the ads.
- **Data safety and SDKs:** an app with ad SDKs that declares no shared data is worth a check by the developer. Say it as something to review, because the store allows exceptions.
- **Rivals removed from the store:** the same search with `published` set to `false` shows how risky the niche is. The data doesn't say why each one left.

Check that the figures agree with each other. If the monthly users are fewer than the installs of one month, leave that figure out and say why.

## 5. The report

Write it in the user's language, with the main finding first:

1. **Summary** in two sentences.
2. **Profile:** release date and age, version, last update, installs, rating, money from ads and best chart positions.
3. **By quarter:** installs, updates and share of 1 and 2 stars, for the last four.
4. **Competitors:** release date, last update, installs, installs per day, change in a year, rating, with ads or not.
5. **Search:** a table with one row per word and one column per app, brands first. In one sentence, where the app wins and where it is missing.
6. **Audience:** main countries, gender, age and device, and how it differs from the rivals.
7. **Reviews:** what they complain about and what they like, with numbers.
8. **What to do:** three actions, in order, each tied to a fact in the report.
9. **What is missing:** data that MobSI doesn't have for this app or its rivals.

End with the sources: the skill that made the report (`my-app-report` and its version), and a table with one row per tool, with its name, what it gave to the report, how many calls and the date of the data. **Never put credits, prices or what the calls cost in the report**, not in the table, the text or a total: talk about cost only in the chat, before you spend. List **every** tool you called, by its exact name, such as `search_apps` or `list_keywords`, including the free ones and the ones that brought no data. If one tool was used in two ways, such as `list_keywords` with and without `"source": "store"`, give each its own row. Build the table from the calls you made, not from memory: `list_charged_requests` (free) has the paid ones. Add that users, audience and money from ads are estimates. Then offer to follow the app and its rivals with [app-watch](../app-watch/SKILL.md), so the next report can say what changed.

Once the user has the result, save it with [publish-report](../publish-report/SKILL.md): it stays unpublished until they press Publish in its preview.
