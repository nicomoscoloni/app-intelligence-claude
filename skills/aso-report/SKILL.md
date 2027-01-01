---
name: aso-report
description: Full app store optimization (ASO) of one app on Google Play and the App Store - keywords people use, its position and its rivals', title and descriptions ready to copy, icon, screenshots and video with a brief for the designer, A/B tests, ratings and reviews, featuring, and a plan with hypotheses and KPIs. Use for questions about ASO, keywords, search or chart positions, app visibility, getting featured, or how to improve a store listing. For downloads, money and audience, use my-app-report.
---

# ASO report

The user gives an app id or a store link. ASO has two jobs, and the report covers both:

- **Be found:** the texts decide for which searches the store shows the app.
- **Be chosen:** the icon, screenshots, video, rating and reviews decide if people install it.

Work through the steps in order. Each one ends in something to change, not in a list of data. If the user asks for only one part, such as the texts or the icon, do step 1 and that part.

## 0. Sources and cost

**Every fact in the report comes from MobSI.** Don't open store pages, search the web or use another tool to fill a gap. If MobSI doesn't have something, write that it is missing and go on without it.

| What you need | Tool |
| --- | --- |
| Listing, images, rating, charts, installs and users | `get_app` |
| Listing and images that people see in a country | `get_app` with `country` |
| Position in the search, the apps above and the charts | `search_apps` |
| What the store suggests while someone types | `list_keywords` with `"source": "store"` |
| Other ideas of keywords | `list_keywords` |
| Countries, gender and age | `get_app_audience` |
| Written reviews | `search_reviews` |
| Installs per day | `get_app_downloads` |
| Videos of the app | `get_app_videos` |

The only other source is the user: Play Console, App Store Connect or Apple Ads data that they share. Mark it as theirs.

Keep a note of each tool you call, what for, and how many times, because the report ends with that list. Before you spend, say in the chat what the calls cost (`get_usage` is free) and wait for a yes.

## 1. Know the app

Call `get_app` and `get_app_audience`. Then write in a few lines:

- what the app does, which problem it solves and for whom
- why someone would choose it over another one
- the two or three countries with most users, and **their language**. Everything after this is in that language
- the goal: more visibility, more installs from the people who already see it, or both

Then read the listing **as people see it in each of those countries**:

```json get_app
{"store": "playstore", "app": {"bundleId": "com.example.app"}, "country": "AR"}
```

The page of that country comes in `localized`: title, short description (`summary`, only on Google Play), description, what's new, price, rating and screenshots. The rest of the answer is one general version, usually in English, so judge the texts and images of `localized`. Add `language` for a second language of the same country. Without it, Google Play uses the main language of the country and the App Store its own default. `available: false` means that the store doesn't offer the app there. Read the main rivals in the same country too.

Look for the app in the other store too, with the `title` filter.

## 2. Collect the keywords

Gather 40 to 60 candidates per language, from these places:

1. **Common sense.** The tasks, problems and needs from step 1, as a person would type them. Searches in a store are short and look for an app, not for information.
2. **Suggestions of the store.** What the search box offers when someone starts to type. Ask with the beginning of each idea, in each country and store:

   ```json list_keywords
   {"store": "playstore", "country": "MX", "q": "asistente", "source": "store"}
   ```

   They come in the order of the store, up to 5 on Google Play and 10 on the App Store. The order is a hint of what people search more, not a volume. Each call is paid.
3. **Rivals.** Words that repeat in the titles of the apps that `search_apps` returns, and in the descriptions that `get_app` brings.
4. **Reviews.** How users call the app and what they ask for, if `search_reviews` has any.
5. **`list_keywords`** without `source` (free), words that MobSI reads every day in each country. They are ideas: the position works for any other word too.

Then combine the words that work into new phrases, and read their results too.

If few words come up, the niche is new, unpopular or people search by brand. Say which one it is. For the App Store, suggest that the user looks at the keyword ideas in Apple Ads.

## 3. Clean and sort the keywords

**Remove** what isn't relevant. Open the results of each search: if the apps there do something else, the word is out, even if it is popular. Remove brands of others and words that aren't true for the app.

**Classify** the rest:

- **Competition:** high, medium or low, from the `installs` of the first five apps of the search. Five giants is high. Small apps among them mean that there is room.
- **Demand:** MobSI has no search volume. If the user shares the popularity of Apple Ads (from 5 to 100) or a figure of their own, use it and say so. Without it, say if the store suggests the word and in which place, and that the volume is unknown. Never invent a number.
- **Length:** one or two words, or three and more. Short ones have more demand and more rivals. Long ones say better what the person wants.
- **Brand or function:** a person who types a function is still choosing.

**Prioritize:** relevance first, then demand if you have it, then competition. A new or small app starts with the long, precise ones. An app that is already on the first page goes for the bigger ones.

## 4. Positions and real rivals

The `keyword` filter of `search_apps` reads the search of either store, for **any keyword** and in 30 countries. `rank` is the exact position, and one call has the app and its rivals:

```json search_apps
{"store": "playstore", "query": {"v": 1, "filters": [{"op": "keyword", "keyword": "anime en español", "country": "MX"}, {"op": "appId", "match": "exact", "values": ["com.example.app", "com.example.rival"]}]}, "sort": "keyword_asc"}
```

- **Find the rivals first.** For the three or four most important words, ask without the `appId` filter and with `"top": 10`. The apps that repeat are the ones to follow in the rest.
- **Both stores.** On the App Store, `values` takes the numeric ids. Positions can be very different from Google Play, so don't assume that one explains the other.
- **Cost.** Each word and country is one call, with a fixed part plus each app returned. Multiply before you start, check it against the included credits of the day in `get_usage`, and wait for a yes. If they aren't enough, begin with the words that matter most and leave the rest for the next day. Don't go into the prepaid balance without asking.
- **Depth.** `keywordSearches` says how many apps the store returned and when it was read. Google Play usually returns up to 30, and fewer for long phrases. The App Store returns up to 250.
- If an app isn't in the list, write that it isn't among the results, and how many there were. An app that MobSI doesn't know yet has no row, so a position can be missing.
- Read all the words on the same day. Positions move one or two places in hours, so don't call that a change.

**How it moved.** `get_app` with `keywords` (up to five, each with its country) brings the position day by day, for the days that somebody read that word. To have every day, offer to follow the main ones with `follow_in_radar` and `"kind": "keyword"`. It uses credits every day until the user stops it, so say it and wait for a yes.

The order of a `text` or `title` search in MobSI is not the position in the store.

Then work out, for each country:

- in how many searches the app is first, 2 to 5, 6 to 10, 11 to 20, lower or absent
- the same count for every other app. **The ones with the highest count are the real rivals**, and often they aren't the ones the user has in mind
- who comes first for the name of the app
- which words the first three have in the title that the app doesn't. It is a sign, not proof

Give each word its next step:

| Position today | What to do |
| --- | --- |
| 1 to 5 | Keep it. Don't take it out of the texts |
| 6 to 20 | Push it first: move it to a field with more weight |
| 21 or lower | Add it to the short or full description and wait for the next round |
| Absent and relevant | It is missing from the texts or it is too hard. Try a longer version of it |

## 5. Write the texts

Fields don't weigh the same, so the best words go to the title. Count the characters with a program, use as many as you can and never go over.

### Google Play

| Field | Limit | Counts for the search |
| --- | --- | --- |
| Title | 30 | Yes, the most |
| Short description | 80 | Yes |
| Full description | 4,000 | Yes |

- **Title:** brand plus the most important keyword, easy to remember. No emoji, no capitals unless the brand has them, and no "best", "top", "free" or "no ads".
- **Short description:** it continues the title and tells the main benefit with one or two keywords. It can repeat a word of the title if it reads well. Google asks for no emoji and no calls such as "download now", so use the benefit to convince.
- **Full description:** between 2,000 and 2,500 characters is a good length. Answer in order what the app does, which problem it solves, how it makes life easier and why it is worth it. The first lines matter most. Then short sections with lists, and a way to contact the developer.
- **Repetition:** the same keyword about once every 250 characters at most. Write the exact phrase, not only its loose words. Count each keyword with a program, and rewrite if it sounds forced.
- Leave out lists of words, other apps, offers, awards, number of installs, testimonials without a name and anything the app doesn't do.

### App Store

| Field | Limit | Counts for the search |
| --- | --- | --- |
| Name | 30 | Yes, the most |
| Subtitle | 30 | Yes |
| Keyword field | 100 | Yes, and only the developer sees it |
| Promotional text | 170 | No. It can change without a new version |
| Description | 4,000 | No. Write it only to convince |

- Apple joins words of the name, subtitle and keyword field **of the same language**. So write single words, separated by commas and without spaces, and check that every important phrase can be formed.
- Don't repeat a word between the three fields. Leave out the category, plurals of words you already have, "app", and filler such as "the", "for" or "with".
- Plurals don't work the same in every language. If the plural is an important search, check it.
- **More languages, more space.** Most countries read two or more languages, each one with its own fields: for example, Mexico also reads English (UK), and the United States also reads Spanish (Mexico). Check the current list before using it. Words of different languages don't join, so keep both halves of a phrase in the same one.
- MobSI doesn't have the keyword field. Ask the user for it, or propose a new one.

### For both

Give one title and one alternative, and a table with each keyword and the field where it went. Adapt the texts to each country with the words that you measured there, don't only translate them. Use only functions that the listing or the reviews confirm.

Check for the usual mistakes, in the current listing and in yours: no keywords in the title, empty subtitle, repeated words in the App Store, stuffed description on Google Play, screenshots without captions, one language for every country.

## 6. Icon, screenshots and video

People who search by function choose with their eyes. Open the icon (`iconUrl`) and the `screenshots` of `localized` in the main country, for the app and three rivals (the leader, one of the same size and one that grows). If you can't see images, say so and don't judge them.

For each app: what does a person understand in three seconds? Is it clear, simple, logical, current, and do the icon, the screenshots and the app look like the same product?

- **Icon:** one simple idea that works very small and on light and dark backgrounds, in the colors of the brand. It doesn't have to be the logo. Avoid text. Put it next to the icons of the first ten results: it either follows the code of the niche or clearly breaks it. Both are valid, and in between it gets lost.
- **Screenshots:** the first ones appear in the search, so they carry the main benefit. One idea in each, in order of importance, with a short caption about what the person gets. Vertical shows more at a glance, and horizontal suits games. Show the real app. On Google Play: two to eight for phones, at least four of 1080 pixels to be recommended, text under 20% of the image and no "download now".
- **Video:** real use from the first seconds, understandable without sound. On Google Play only the first 30 seconds play on their own.
- Look for dates, blurred parts and names of other companies.
- Plan versions for holidays or seasons, if the niche has them.

### Brief for the designer

If something has to change, write it so that a designer can start today:

1. who the user is, what they like and what they want to solve
2. what to make, for which store, with sizes
3. each screenshot in order: screen of the app, caption and a second option for the caption
4. two color options that work for the icon and the screenshots together
5. examples from rivals and from other niches, with what to take from each one
6. what is needed: original screens, logo, fonts and brand rules

### A/B tests

Propose the first two tests. One element at a time, with options that are really different, for at least one full week and without campaigns or holidays in the middle. Compare before, during and after. Google Play has experiments in Play Console, and the App Store has product page optimization. A small app may not have enough visits for a clear answer, and no test is a guarantee.

## 7. Rating and reviews

They change the conversion and also the position. Some people filter by 4 stars or more, so under 4.0 this goes before the texts.

Use `search_reviews`. If its `total` is 0, MobSI has no written reviews of that app: say it, compare the `histogram` and the rating with the rivals, and leave out the themes and the share of answers. Each review returned is charged, so a full page costs much more than a search without results: check the price in `get_usage` and narrow by stars and dates before you ask. The stars in `breakdown` ignore the `ratings` filter, so one page of 1 and 2 stars also gives the full split. Read them one by one and give:

- the rating next to the rivals, in each country
- the main complaints, with how many of the critical reviews mention each one and a short quote
- what people like most, in their words: use it in the screenshots
- the share with an answer from the developer, next to the leader

Then the plan:

- **Answer** fast, starting with the negative ones and after every update. Each answer is personal and polite, admits the mistake, says what was fixed and never argues. Everybody who opens the page reads it. Write answers for the three most common complaints.
- **Ask for a rating** after the person finishes something that went well, such as a level or a task. Never on the first opening, during the tutorial or in the middle of something urgent. Don't insist, and use the dialog of each store. Don't ask "do you like the app?" before it, because Google doesn't allow it.
- **Report** spam and offensive reviews. Never buy reviews or offer something for them.

A problem that stops people from using the app goes above any change in the listing.

## 8. Charts and featuring

Not everybody comes from the search. People also find apps in charts, similar apps and collections. See the charts of both stores for the app and its rivals. `top` goes up to 200 on Google Play and 100 on the App Store:

```json search_apps
{"store": "playstore", "query": {"v": 1, "filters": [{"op": "ranking", "country": "AR", "chart": "top_free", "category": "PRODUCTIVITY", "top": 200}, {"op": "appId", "match": "exact", "values": ["com.example.app", "com.example.rival"]}]}, "sort": "ranking_asc"}
```

MobSI doesn't say if an app was featured. Judge if it is ready to ask for it, and mark what is missing:

- rating of 4.0 or more, and recent and constant updates
- stable and fast. The user can see it in Android vitals
- good design, easy to use and accessible
- a careful listing, translated and adapted to each country
- something new to tell: a launch, a big update, a season or a technology of the platform

If it is ready, draft the request: what the app does and why now, what is new, the story of the team, countries and languages, how it earns money, marketing plans and links. On the App Store it goes in Featuring Nominations of App Store Connect, at least two weeks before and up to three months for a bigger chance. Nobody can promise it. If the app isn't ready, one sentence is enough.

## 9. Measure and repeat

ASO is a cycle: research, write, publish, measure and change again.

**KPIs,** with today's figure and a goal. A goal is not a forecast:

- from outside: searches in the first 5, 10 and 20, position in charts, rating, share of critical reviews and share answered
- from the console of the user: impressions, visits to the page, installs, conversion and retention. Ask for them, separated by search and browse. Without them, say that the conversion is unknown

**Read the result:**

| What happens | What to change |
| --- | --- |
| Few impressions | Keywords and texts |
| Many impressions, few visits or installs | Icon, first screenshots and rating |
| Many installs, low retention | The app, or a listing that promises something else |

**Rounds:**

1. Publish the new texts and see for which searches the app appears.
2. After about four weeks, keep the words that respond, move them to stronger fields and change the ones that didn't move.
3. Work on the images with A/B tests.

Also repeat it when a season comes, when a rival changes its listing or when a paid campaign starts. Don't change texts and images at the same time, or nobody will know what worked.

**Hypotheses.** Write three to five as "if we change X, Y will improve, because Z", with the figure that proves it and the date to look at it. Test each one alone, and then together. Look for them in: icon, first screenshots, title, short description, structure of the full description, keyword field, "what's new", size of the app and how often it updates next to its rivals, names of in-app purchases and events, answers to reviews, and new countries.

## 10. The report

Write it in the user's language, as a document if you can make one:

1. **Summary:** the main finding with its numbers, and three to five changes in order, with why and how much effort.
2. **The app and its audience.**
3. **Keywords:** a table with word, competition, position in each country, who is above and where it goes. Add the place in the suggestions of the store, and the demand only if the user gave it.
4. **Visibility and real rivals.**
5. **New texts, ready to copy,** for each store, with the characters counted.
6. **Images:** problems, brief for the designer and first tests.
7. **Rating and reviews:** themes and answers ready to use.
8. **Charts and featuring.**
9. **Plan:** rounds, hypotheses and KPIs.
10. **Sources and limits:** the skill that made the report (`aso-report` and its version), and a table with one row per tool: its name, what it gave to the report, how many calls and the date of the data. **Never put credits, prices or what the calls cost in the report**, not in the table, the text or a total: talk about cost only in the chat, before you spend. List **every** tool you called, by its exact name, such as `search_apps` or `list_keywords`, including the free ones and the ones that brought no data. If one tool was used in two ways, such as `list_keywords` with and without `"source": "store"`, give each its own row. Build the table from the calls you made, not from memory: `list_charged_requests` (free) has the paid ones. Then what MobSI doesn't have for this app. Positions change by day and by person. What is an opinion says so. If the app offers content of others, remind the user that they need the rights, without accusing them.

Before you send it, check that every figure is tied to a MobSI tool or to data of the user, that no text goes over its limit, that every keyword of the first group is in some field, and that every promise is true. If a section doesn't lead to a change, cut it.

Then offer to follow the main keywords every day or to repeat the same searches in four weeks, and to follow the app and its rivals with [app-watch](../app-watch/SKILL.md).

Once the user has the result, save it with [publish-report](../publish-report/SKILL.md): it stays unpublished until they press Publish in its preview.
