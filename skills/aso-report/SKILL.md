---
name: aso-report
description: Professional app store optimization report of one app - real keywords with its position and its rivals' in each country, who owns the first places, the full listing compared (texts, icon, screenshots, video, rating), what reviews say, new texts ready to copy and a plan to measure it. Use for questions about ASO, keywords, search or chart positions, or how to improve a store listing. For downloads, money and audience, use my-app-report.
---

# ASO report

The user gives an app id or a store link. The report must answer three questions: where does the app appear today, why do others appear above it, and what should change first. A list of missing data is not a report: if MobSI doesn't have something, get it from the public store page, and say where each number comes from.

It needs web access to `play.google.com` for the search, the suggestions and the listings. Without it, say at the start that the report covers only charts, the words MobSI follows and the texts, and offer to go on. The search steps are for Google Play. For the App Store, cover the listing, the rating and the charts.

Say what the MobSI calls cost (`get_usage` is free) and wait for a yes. The public pages are free. Read each page once and don't send more than a few requests at a time.

## 1. The app, its countries and its language

Call `get_app` and `get_app_audience`. Pick the two or three countries with most users and work in **their language**. MobSI usually returns the texts in English, so read the local listing on the store page: `https://play.google.com/store/apps/details?id=<id>&hl=<language>&gl=<country>`. The short description is in the `description` meta tag.

Look for the app in the other store too, with the `title` filter, and compare both listings.

## 2. Is ASO worth it for this app?

Answer it before the details, with the three factors of the [ASO Index 2022](https://asodesk.com/blog/wp-content/themes/asodesk/img/content/ASO-Index-2022-Which-apps-need-ASO.pdf) by Asodesk: how many downloads of the category come from the search, how many searches have no brand, and how many people who see an app download it. Averages of seven countries:

| Category | From search | Without a brand | Conversion |
| --- | --- | --- | --- |
| Education | 71.24% | 62.93% | 4.60% |
| Entertainment | 35.71% | 43.71% | 2.81% |
| Finance | 78.98% | 46.87% | 5.24% |
| Health & Fitness | 30.52% | 70.53% | 3.58% |
| Lifestyle | 26.58% | 31.82% | 3.26% |
| Music | 88.05% | 49.29% | 3.94% |
| Photo & Video | 61.21% | 51.12% | 3.91% |
| Productivity | 51.53% | 46.86% | 4.13% |
| Shopping | 73.21% | 42.60% | 2.41% |
| Social Networking | 57.61% | 29.61% | 2.98% |
| Utilities | 67.37% | 64.54% | 4.77% |
| Average | 64.7% | 45.83% | 3.81% |

The PDF has the other categories and the figures of the USA, the UK, China, Japan, France, Spain and Australia. They are from the **App Store in 2022**. Say so every time, and never show them as data of the app or of Google Play. Then look at the niche: if the suggestions for its main word are names of apps, people search by brand, and if they are phrases, there is room.

End with what it means: work more on words, on conversion or on the brand.

## 3. Find the words people use

Build 40 to 60 searches, at least half of them with four words or more. Don't invent them:

- **Suggestions of the store.** What Google Play suggests when someone types a word is what people search for. Try the main word alone, followed by each letter, and with verbs ("watch", "download", "app to"), in each country. Read the suggestions by typing in the search box with a browser, or with the request that the page itself makes.
- **Titles of the rivals.** The words that several of them repeat.
- **Reviews.** How users describe the app and what they ask for.
- **The words MobSI follows**, with `list_keywords` (free).

Include the name of the app. Note where it comes in the suggestions, because a well-known name is an asset.

## 4. Positions, for the app and for everybody else

Start with the words MobSI follows. `rank` is the exact position:

```json search_apps
{"store": "playstore", "query": {"v": 1, "filters": [{"op": "keyword", "keyword": "asistente de ia", "country": "ES", "top": 50}, {"op": "appId", "match": "exact", "values": ["com.example.app", "com.example.rival"]}]}, "sort": "keyword_asc"}
```

For the rest, read `https://play.google.com/store/search?q=<words>&c=apps&hl=<language>&gl=<country>` and number the apps in order, without repeating any. Save the **whole list** of every search, not only the position of the app. Then work out:

- in how many searches without a brand the app is first, 2 to 5, 6 to 10, 11 to 20, lower or absent, in each country. The first five places give good visibility, and up to 20 there is potential
- the same for short and for long searches
- who comes first for the name of the app. Someone else there is a problem to solve
- the count of the first 10 for every other app. **The ones with the highest count are the real rivals**, and they are often not the biggest ones
- which small apps are above the app, comparing the installs in the store
- which words the first three have in their titles that the app doesn't. It is a sign, not proof

If an app isn't in the list, write that it isn't among the results shown, and how many there were. The order of a `text` or `title` search in MobSI is not the position in the store.

## 5. Choose the words to attack

Sort them in groups and say where each word goes (title, short description, full description or screenshot):

1. **With a good position:** the app is between 6 and 20 and the word describes it well.
2. **With less competition:** few rivals are among the first 10. Open the list before you trust it: a word without rivals can belong to giants such as Netflix.
3. **Of the rivals:** most of them are there and the app isn't. Look for the word that repeats.
4. **Leave out:** the results are another kind of app, the word isn't true for the app, or it is the brand of someone else.

There is no search volume in these sources. Say it, and don't make up a number or a score that looks like one.

## 6. Charts

The position in the charts of both stores, for the app and its rivals. `top` goes up to 200 on Google Play and 100 on the App Store:

```json search_apps
{"store": "playstore", "query": {"v": 1, "filters": [{"op": "ranking", "country": "AR", "chart": "top_free", "category": "PRODUCTIVITY", "top": 200}, {"op": "appId", "match": "exact", "values": ["com.example.app", "com.example.rival"]}]}, "sort": "ranking_asc"}
```

If nobody but a giant is there, one sentence is enough.

## 7. Compare the whole listing

Take three rivals: the leader, one of the app's size and one that grows. Compare title and its length, short description, full description, screenshots, video and local rating.

**Look at the images.** Download the icon and the screenshots and open them. For each app, say what a person understands in three seconds: is there text, does it name a benefit, is it readable, does it look old? Look for dates, blurred parts, names of other companies and a size under 1080 pixels. If you can't see images, say so and don't judge them.

Check against the rules of Google Play:

- title up to 30 characters, short description up to 80, full description up to 4,000
- no "free", "no ads", rankings, prices or emoji in the title
- no brands of others, no lists of keywords, no testimonials without a name
- two to eight phone screenshots, with text under 20% of the image, and at least four of 1080 pixels to be recommended by the store

The App Store has 30 characters for the name, 30 for the subtitle and 100 for the keyword field, which only the developer can see. There, the description doesn't count for the search. Don't repeat words between the three fields, and leave out words such as "app", "free" or "the".

## 8. Rating and reviews

Use `search_reviews`. If its `total` is 0, read the newest ones on the store page, about 150. Read the ones with 1 and 2 stars one by one and count the themes by hand. Give:

- the main complaint, with how many of the critical reviews mention it and a short quote
- what people like most, in their words: that is what the screenshots should say
- the share with an answer from the developer, next to the leader

A problem that stops people from using the app goes above any change in the texts.

## 9. Write the new listing

Give it ready to copy, in the language of the users and with the number of characters counted by a program:

- one title and one alternative
- the short and the full description, with the words of the first groups in natural sentences
- the order of the screenshots, with the text of each one
- the name, subtitle and keyword field of the App Store, if the app is there
- a version for each country, if they use different words
- an idea for the icon, only if it has a problem

Use only functions that the listing or the reviews confirm, and list what the user has to check before publishing. If the app offers content of others, remind them that they need the rights, without accusing them.

## 10. The report

Write it in the user's language, as a document if you can make one:

1. **Summary:** the finding in one sentence with its numbers, and a table with three to five changes in order: what, why and effort.
2. **Is ASO worth it:** the three factors of the category and what they mean for the app.
3. **Visibility:** the searches by range of position, one column per country.
4. **Words:** a table for each group, one row per word and one column per country.
5. **Who owns the first places:** apps by number of searches in the first 10, with their installs.
6. **The listing next to its rivals,** with the concrete problems.
7. **Rating and reviews.**
8. **The new listing.**
9. **Plan in three rounds:** appear in more searches, focus on the ones that respond, and then get more installs from them. Texts first and images later, with about four weeks between them. Play Console can test icon, screenshots and descriptions. Add three or four hypotheses with the way to check each one, and today's figures with a goal. A goal is not a forecast.
10. **Sources and limits:** MobSI, the store page or Asodesk for each block, and the date. Positions change by day and by person. Impressions, visits, installs and conversion are only in the developer's console, so ask for them.

Before you send it, reread it as the owner of the app would. If a section doesn't lead to a change, cut it.

Then offer to repeat the same searches in four weeks, and to follow the app and its rivals with [app-watch](../app-watch/SKILL.md).
