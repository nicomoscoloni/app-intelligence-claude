---
name: my-app-report
description: Full report of one app from its id or store link with MobSI data - release date, updates per quarter, downloads, main competitors, audience, reviews, rankings, money and SDKs - ending in what to do next. Use when someone gives an app id and wants to know everything about it, how it is doing or who it competes with. To research apps that aren't theirs around one specific question, use app-teardown.
---

# My app report

The user gives an app id or a store link, and gets the whole picture with the numbers crossed, not a list of fields.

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

Then give the total and wait for a yes. For each app, the app itself included: `get_app`, `get_app_downloads` and `get_app_audience`. For the reviews: about ten pages for the main app and one for each competitor. Updates per quarter take one more page of reviews per month. Offer a short version without the last two. Before giving the total, ask for one page of reviews of the main app: if `total` is 0, take the reviews and the updates out of the plan.

## 3. Get the data

**Downloads.** `get_app_downloads` for all. Compare installs **per day** in the current month with the same month a year ago, because the month is partial and there are seasons. Add the installs per day of each quarter. Use `gained`, which already leaves out the corrections of the store listed in `adjustments`. If a rival has less than a year of data, say since when instead of giving a yearly change. On the App Store the counter is reviews, so say it.

**Releases and updates.** `released` and `updated` come in `get_app`. MobSI has no list of past versions, but each review says the version of the app. Read one page per month, the newest of each, and take the highest version:

```json search_reviews
{"store": "playstore", "app": {"bundleId": "com.example.app"}, "since": "2026-01-01", "until": "2026-01-31", "sort": "newest"}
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

If `total` is 0, MobSI has no written reviews of that app, even if it has thousands of ratings. Use `histogram` for the share of 1 star and compare it with the rivals, and `ratingsGained` for the pace. If you can open the store page, quote the few reviews it shows and say that they are not a sample.

**The rest is already in `get_app`:** best chart positions, `keywords`, `revenueByMonth`, prices, SDKs and ad networks. Compare the SDKs only when they explain something, such as a rival without ads.

## 4. Cross the numbers

This is what makes the report useful. Look for:

- **Downloads and updates:** did a quarter with more updates bring more installs? Say that they happened together, not that one caused the other.
- **Updates and reviews:** did complaints start after a version? The reviews have the version and the date.
- **Ads and reviews:** if people complain about ads, do the rivals that grow have ads?
- **Audience and charts:** countries with many users and a poor position, or the opposite.
- **Money and downloads:** is it earning more from fewer people, or the other way around?
- **Money per user:** `revenue` for each 1,000 monthly users, next to the rivals. It shows if the gap is in the users or in the ads.
- **Data safety and SDKs:** an app with ad SDKs that declares no shared data is worth a check by the developer. Say it as something to review, because the store allows exceptions.
- **Rivals removed from the store:** the same search with `published` set to `false` shows how risky the niche is. The data doesn't say why each one left.

Check that the figures agree with each other. If the monthly users are fewer than the installs of one month, leave that figure out and say why.

## 5. The report

Write it in the user's language, with the main finding first:

1. **Summary** in two sentences.
2. **Profile:** release date and age, version, last update, installs, rating, money from ads, best chart positions and keywords.
3. **By quarter:** installs, updates and share of 1 and 2 stars, for the last four.
4. **Competitors:** release date, last update, installs, installs per day, change in a year, rating, with ads or not.
5. **Audience:** main countries, gender, age and device, and how it differs from the rivals.
6. **Reviews:** what they complain about and what they like, with numbers.
7. **What to do:** three actions, in order, each tied to a fact in the report.
8. **What is missing:** data that MobSI doesn't have for this app or its rivals.

End with `Source: MobSI, <date>. Users, audience and money from ads are estimates.` and what the calls cost. Then offer to follow the app and its rivals with [app-watch](../app-watch/SKILL.md), so the next report can say what changed.
