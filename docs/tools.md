# Tools

Generated from the tool catalog of this version. Your client always gets the live descriptions from the server, and `get_usage` returns the current prices.

## Apps

### search_apps

Search Play Store or App Store apps by text and filters, sorted, 30 apps per page. Build `query.filters` with the ops, limits and values of list_filter_options. All of them must match; to combine them another way, use groups as items: `{ operator: "or", value: [...] }`, `{ operator: "and", value: [...] }` and `{ operator: "not", value: [...] }`, which nest. `query` can also be one node, `{ operator: "and", value: [{ operator: "installs", value: { min: 1000000 } }, ...] }`. Pass `nextCursor` back as `cursor` for the next page. To see how apps rank in the store's own search for any keyword, on either store and today, use the `keyword` filter, like `{ op: "keyword", keyword: "photo editor", country: "US" }`: the store is read at that moment if nobody looked it up today, rows come in the store's order with their position in `rank`, and `keywordSearches` brings the date of the reading and how many apps the store returned. To follow one app, add the `appId` filter. Results never include full contact values: `contactPreview` shows a masked email, phone and website domain (like `su••••@tr••••.com`). Pass `include: ["contact"]` to get each app's full contact in `contact` (one charge per developer the call unlocks for your account, see below). Costs 3 credits per call plus 2 credits per app returned (0.4 credits for an app your account already paid for in a search, if its data has not changed since; a search with no results costs only the fixed part; a full page of 30 apps costs 63 credits, which is held while the call runs), paid first from today's included credits (3,000 credits a day with the plan, 1,000 credits in a new account's free days; shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged. With `include: ["contact"]`: plus 5 credits for each developer whose contact this call unlocks for your account, always from your prepaid credits (never the included credits); contacts already unlocked, and apps with no contact, are free. Up to 150 credits is held while the call runs and what is not delivered is returned at once (`usage.chargedCredits` is what you paid).

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store to search: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `query` | Yes | What to search: `{ v: 1, text?, filters? }`, or the same query written as one node, `{ operator: "and", value: [...] }`, where `and`, `or` and `not` nest and every filter is `{ operator, value }`. |
| `sort` | No | Order of the results. Default: by position with a `keyword` filter; else `relevance` with `text`; without it, `mau_desc` on the Play Store and `reviews_desc` on the App Store. The filter catalog lists the sorts of each store. |
| `cursor` | No | `nextCursor` of the previous page, to get the next one, with the same store, query and sort. Omit it (or null) for the first page. |
| `include` | No | Extra data to include, each charged per item actually delivered. `"contact"`: the full developer contact of each app (email, phones, website, address, legal data), charged once per developer this request unlocks for your account; apps already unlocked, or with no contact, are not charged. Never paid from the included credits: the maximum (one contact per app) is held from your balance and what is not delivered is returned at once. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### get_app

Full data of one app: store listing, ratings, estimates (monthly and daily users, ad revenue and CPM), whether it is still published, permissions, the SDKs it uses and, on the Play Store, its ad networks (from app-ads.txt) and the apps the store recommends with it. With `include: ["contact"]` it also brings the developer's full contact (`contact`) and unlocks that developer for your account. Identify it by `bundleId`, or by `trackId` on the App Store. `sdks.items` has one entry per SDK of the store's SDK catalog (copies of the same SDK merged, sorted by name; any id works in the `sdk` filter of search_apps and in get_sdk); `sdks.unresolved` counts detected ids the catalog does not have, and `sdks.status` is `catalog_unavailable` (with no items) when the catalog could not be read, which does not fail the call. With `keywords` (up to 5, each a keyword and a country) it also brings `keywordHistory`: the app's position in the store's search for each one, day by day, over the last 90 days. It has the days that keyword was read, which is every day while it is followed with follow_in_radar; for its position right now use the `keyword` filter of search_apps. With `country` (and `language`, if you want another one than the country's) it also reads the app's page in the store of that country right now and returns it in `localized`: title, descriptions, what's new, price, rating and screenshots as people see them there, which developers can change by country. Costs 5 credits per call (1 credit if your account already paid for this app's details and its data has not changed since, except with `country`), paid first from today's included credits (3,000 credits a day with the plan, 1,000 credits in a new account's free days; shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged. With `include: ["contact"]`: plus 5 credits for each developer whose contact this call unlocks for your account, always from your prepaid credits (never the included credits); contacts already unlocked, and apps with no contact, are free. Up to 5 credits is held while the call runs and what is not delivered is returned at once (`usage.chargedCredits` is what you paid).

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the app: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `app` | Yes | The app: `{ bundleId }` on the Play Store, `{ trackId }` on the App Store. |
| `include` | No | Extra data to include, each charged per item actually delivered. `"contact"`: the full developer contact of each app (email, phones, website, address, legal data), charged once per developer this request unlocks for your account; apps already unlocked, or with no contact, are not charged. Never paid from the included credits: the maximum (one contact per app) is held from your balance and what is not delivered is returned at once. |
| `keywords` | No | Store searches to bring the app's position history for, in `keywordHistory`: up to 5, each a keyword and a country. |
| `country` | No | ISO 3166-1 alpha-2 country, such as `AR`: also reads the app's page in the store of that country right now, and returns it in `localized`. |
| `language` | No | With `country`: the language to read that page in, such as `es` or `pt-BR`. Without it, the country's main language on the Play Store and the store's own default for the country on the App Store. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### get_app_audience

The estimated audience of one app, from our last analysis (`analyzedAt`): monthly users, and how the audience splits by country (top 20), gender, age and device. Shares are estimates over the app's whole audience, weighted by activity, so they are not a count of users; `otherShare` is the part that is not broken down. `categories` say what the app is about and can differ from its store category. When there is nothing to show, `status` is `empty` and nothing is charged. For the app itself use get_app. Costs 15 credits per call (3 credits if your account already paid for this app's audience and it has not changed since), paid first from today's included credits (3,000 credits a day with the plan, 1,000 credits in a new account's free days; shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the app: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `app` | Yes | The app: `{ bundleId }` on the Play Store, `{ trackId }` on the App Store. |
| `include` | No | Extra data to include, each charged per item actually delivered. `"contact"`: the full developer contact of each app (email, phones, website, address, legal data), charged once per developer this request unlocks for your account; apps already unlocked, or with no contact, are not charged. Never paid from the included credits: the maximum (one contact per app) is held from your balance and what is not delivered is returned at once. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### get_app_videos

YouTube videos of one app, most viewed first (up to 10): title, channel, date, duration and views, and why each one is the app's (`match`): its description links to the app in the store (`link`), or it is the video the developer put on the Google Play listing (`promo`). A video that only names the app is never counted. `count` and `views` cover all the videos found, `checkedAt` is when YouTube was last searched (every 30 days, only for the biggest apps of each store). `status` is `none` when no video is the app's and `not_checked` when it has not been searched yet; neither is charged. When your included credits, balance or spend caps do not cover every video, fewer are listed (at least one). For the app itself use get_app. Costs 0.9 credits per video returned (an app with no videos is free), paid first from today's included credits (3,000 credits a day with the plan, 1,000 credits in a new account's free days; shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the app: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `app` | Yes | The app: `{ bundleId }` on the Play Store, `{ trackId }` on the App Store. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### search_reviews

Reviews from the Play Store or the App Store, with their date: one app's (`app`) or every app's in the store, 50 per page. Filter by words in the review (`text`, accents and case ignored), stars, language (Play Store, which shows reviews by language) or country (App Store, which keeps only the latest 500 per country), dates, whether the developer answered, and the app's category, company or whether it is a game. Each review has its stars, title (App Store), text, version of the app, "helpful" votes, date and the developer's answer (Play Store); never the reviewer's name. Where the review or the developer's answer repeats that name, it is replaced by `[name]` (a nickname or a different spelling can slip through). An edited review shows its latest text and date. Sort by `newest` (default), `oldest`, `most_liked` or `relevance` to `text`. With `app` and no `cursor`, `breakdown` counts the matching reviews by star and by language or country. `total` counts up to 10000. Pass `nextCursor` back as `cursor`, with the same filters and sort, for the next page. We keep reading new reviews of the apps with the most ratings first, so recent reviews of small apps can be missing. For the app itself use get_app. Costs 3 credits per call plus 1.5 credits per review returned (0.3 credits for a review your account already paid for, if it has not changed since; a search with no results costs only the fixed part; a full page of 50 reviews costs 78 credits, which is held while the call runs), paid first from today's included credits (3,000 credits a day with the plan, 1,000 credits in a new account's free days; shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `app` | No | Only this app's reviews. The app: `{ bundleId }` on the Play Store, `{ trackId }` on the App Store. Without it, reviews of every app in the store. |
| `text` | No | Words in the review's title or text, accents and case ignored; all of them must appear. `"two words"` is a phrase, `-word` leaves out reviews with it, and `a \| b` matches either. |
| `ratings` | No | Only these stars, from 1 to 5. |
| `languages` | No | Play Store only: languages the reviews were read in, as Google Play names them (`en`, `es`, `pt`, `zh-TW`, `iw`...). |
| `countries` | No | App Store only: countries the reviews were read in (ISO two-letter codes, such as `US`). |
| `since` | No | Reviews written or edited on this UTC day or later. |
| `until` | No | Reviews written or edited on this UTC day or before. |
| `replied` | No | `true`: only reviews the developer answered; `false`: only unanswered ones. |
| `categoryId` | No | Only apps of this store category (the `category.id` of the app). |
| `companyId` | No | Only apps of this company (the `companyId` of the app). |
| `isGame` | No | `true`: only games; `false`: only apps that are not games. |
| `sort` | No | `newest` (default) or `oldest` by date, `most_liked` (Play Store: "helpful" votes; App Store: votes), or `relevance` to `text` (needs `text`). |
| `cursor` | No | `nextCursor` of the previous page, with the same filters and sort. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### request_sdk_analysis

Ask for the SDKs of one app to be analyzed again from its latest version in the store. It runs in the background and usually takes a few minutes, longer when many are waiting: the call returns the request (`status` `queued`), follow it with get_sdk_analysis_status, and the account gets an email when it ends. When it is `done`, get_app shows the new SDKs and `sdkAnalysis` says when and which version. While a request for the app is `queued` or `running`, calling again returns it and is not charged. There is no limit on how many you request: when there are many, the rest wait for their turn, and one email covers all that end together. If the last analysis is already of the version the store has today, and with every SDK we detect, it fails with `sdk_analysis_up_to_date` and is not charged: a new analysis would most likely find the same. To run it anyway, at the same price, call it again with `repeat: true`; ask the user first. Fails with `not_available` when new analyses cannot be requested for the store. Costs 50 credits per call, always from your prepaid credits (never from the included credits). Failed calls are not charged. If the analysis itself fails, what it cost goes back to your balance.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the app: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `app` | Yes | The app: `{ bundleId }` on the Play Store, `{ trackId }` on the App Store. |
| `repeat` | No | Analyze the app again even if its last analysis is already up to date, at the same price. Without it, such a request fails with `sdk_analysis_up_to_date` and is not charged. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### get_sdk_analysis_status

Free: the latest SDK analysis your account requested for one app with request_sdk_analysis (`queued`, `running`, `done` or `failed`, with its dates, its `step` and its `progress` from 0 to 100), or null if none, whether new analyses can be requested for the store (`available`), whether the last one is already up to date (`upToDate`) and what a new one costs (`priceCredits`). A `failed` request says whether its cost is already back on your balance (`refunded`).

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the app: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `app` | Yes | The app: `{ bundleId }` on the Play Store, `{ trackId }` on the App Store. |

### get_app_downloads

The store counter of one app over time: on the Play Store the exact install counter and the ratings count, on the App Store the review count (the App Store does not publish downloads; `metric` says which). `daily` has every UTC day of the last 2 years up to the last reading (`total: null` on days without one). `monthly` has every month since the first reading: its last reading, and in `gained` how much the counter grew in the month, meaning its new downloads or new reviews. Daily readings start in September 2026; older months have a few readings each and some have none, and Google Play sometimes leaves its counter stuck for days and then catches up, so the growth between two readings is spread over the days between them, and `estimated` says when `gained` relies on that. `adjustments` lists jumps of the counter that are not downloads (nearly every Google Play app had one in March 2026); `gained` leaves them out. `markers` are the release and last update dates. If there are no readings for the app, the call fails with `no_history` (or `app_not_found`) and nothing is charged. For the app itself use get_app. Costs 8 credits per call (1.6 credits if your account already paid for this app's download history and it has not changed since), paid first from today's included credits (3,000 credits a day with the plan, 1,000 credits in a new account's free days; shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the app: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `app` | Yes | The app: `{ bundleId }` on the Play Store, `{ trackId }` on the App Store. |
| `include` | No | Extra data to include, each charged per item actually delivered. `"contact"`: the full developer contact of each app (email, phones, website, address, legal data), charged once per developer this request unlocks for your account; apps already unlocked, or with no contact, are not charged. Never paid from the included credits: the maximum (one contact per app) is held from your balance and what is not delivered is returned at once. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### list_keywords

Keywords to look up in a store, in a country. By default, free: the ones we look up every day, as ideas for the `keyword` filter of search_apps, which takes any keyword and not only these. Alphabetical; with `q`, those containing the text, the ones that start with it first. With `source: "store"`: what the store's own search box suggests to someone who types `q`, read from the store when you ask (at most an hour old) and in its order (up to 5 on the Play Store, 10 on the App Store). Stores do not say how many people search for each one, so the order is the hint. The answer is the plain list, without `usage`: the charge is in list_charged_requests. Only with `source: "store"`: Costs 1 credit per call, paid first from today's included credits (3,000 credits a day with the plan, 1,000 credits in a new account's free days; shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store whose keywords to list. |
| `country` | Yes | Market of the searches, as in the `keyword` filter (Play Store has no `CN`). |
| `q` | No | Only keywords that contain this text (case and extra spaces ignored). Those that start with it come first. With `source: "store"`, what the person is typing in the store's search box (required). |
| `source` | No | `daily`: the keywords we look up every day, free. `store`: what the store's search box suggests for `q`, in the store's order (up to 5 on the Play Store, 10 on the App Store). |
| `limit` | No | How many keywords to return, 1 to 1000. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

## Companies and contacts

### search_companies

Search Play Store or App Store developers (companies) by name, or by developer id, with filters, sorted, 30 per page. Build `query.filters` with the ops of list_filter_options with `subject: "companies"`. Pass `nextCursor` back as `cursor` for the next page; a follow-up page whose records all turn out unreadable is not charged and reports no rows and `total: 0`. Rows carry presence flags from the company record (`contactAvailable`), never contact values. Company totals are stored with the company record and refreshed separately from the apps; App Store totals count about 0.4% duplicate records, which are returned once. For one company's live totals use get_company, and for its apps search_apps with the `developerId` filter. Costs 3 credits per call plus 0.9 credits per company returned (0.18 credits for a company your account already paid for in a search, if its data has not changed since; a search with no results costs only the fixed part; a full page of 30 companies costs 30 credits, which is held while the call runs), paid first from today's included credits (3,000 credits a day with the plan, 1,000 credits in a new account's free days; shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store whose developers to search: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `query` | Yes | What to search: `{ v: 1, text?, filters? }`. |
| `sort` | No | Order of the results. Default: `relevance` with `text`, `mau_desc` without it. `installs_desc` is Play Store only, and `dau_desc` isn't available yet. The filter catalog (subject `companies`) lists the sorts of each store. |
| `cursor` | No | `nextCursor` of the previous page, to get the next one, with the same store, query and sort. Omit it (or null) for the first page. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### get_company

One developer (company) by `developerId` (the `developerId` of search_companies or an app's `developer.id`: on the Play Store the id as in the developer page URL, sent as is; on the App Store the numeric id). Stored company totals and LinkedIn data, plus live totals from its apps; `profile` is `apps_only` when the store has no company record. `contactAvailable` and `contactSource` say which contact fields exist and where a contact would come from, never their values. If the store has neither a company record nor apps for the id, the call fails with `developer_not_found` and nothing is charged. For its apps use search_apps with the `developerId` filter. Costs 5 credits per call (1 credit if your account already paid for this company's details and they have not changed since), paid first from today's included credits (3,000 credits a day with the plan, 1,000 credits in a new account's free days; shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the developer: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `developerId` | Yes | The developer id: on the Play Store, the `id` of the developer page URL, sent as is (such as `Google+LLC` or a 19-digit number); on the App Store, the numeric id of apps.apple.com/developer/id… (1 to 15 digits). |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### get_developer_contact

The published contact (email, phones, website, address, legal data) of a developer, by one of its apps (`app`) or by its id (`developerId`, as in search_companies): pass exactly one. The first call unlocks the developer for your account (all its apps) and later calls, by any of its apps or by its id, return it again for free (`usage.funding` is `unlocked`). By `developerId` the contact comes from the current listing of its most complete app, with what that one lacks taken from its other apps (`source: "app"`), or, when none of its apps has one, from the company record (`source: "company_record"`, which may be older). If there is no contact, the call fails with `no_contact` and nothing is charged. With `onlyIfUnlocked: true` it only answers when it is already unlocked. Costs 5 credits per call, always from your prepaid credits (never from the included credits). Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the app or developer: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `app` | No | The app: `{ bundleId }` on the Play Store, `{ trackId }` on the App Store. Pass either `app` or `developerId`. |
| `developerId` | No | The developer id: on the Play Store, the `id` of the developer page URL, sent as is (such as `Google+LLC` or a 19-digit number); on the App Store, the numeric id of apps.apple.com/developer/id… (1 to 15 digits). Use it instead of `app` to get the contact of a developer (company) directly. |
| `onlyIfUnlocked` | No | true: answer only if the contact is already unlocked for your account (free); otherwise fail with `not_unlocked` and charge nothing. Omitted or false: buy it if it is not unlocked yet. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### search_publishers

Search the ad publishers (accounts in ad networks: Google AdMob and Ad Manager, Meta, Unity, AppLovin and others) used by the published apps of a store, by any of their ids or by name, with filters, sorted, 30 per page. For Google the text can be the publisher id (`pub-…`), an AdMob app id (`ca-app-pub-…~…`), an ad unit id or the digits of either. Build `query.filters` with the ops of list_filter_options with `subject: "publishers"`; pass `nextCursor` back as `cursor` for the next page. Accounts come from the apps themselves (Google) and from the DIRECT lines of the developers' app-ads.txt (every network), refreshed daily. `name` is the account's public name in its network, when it has one. A publisher used by apps of many companies is usually an ad network or an intermediary, so do not read it as one owner; a `max` on the `companies` filter leaves those out, and `appsInApp` (Play Store, Google) counts the apps that carry the id inside. Every total counts published apps only; on the App Store `installs`, `mau`, `appsInApp` and `admobAppIds` are null. For its apps use search_apps with the `publisher` filter, plus `published` to leave out the ones no longer in the store; for apps with no account of their own, the `admobAppIdKind` filter. Costs 3 credits per call plus 0.9 credits per publisher returned (0.18 credits for a publisher your account already paid for in a search, if its data has not changed since; a search with no results costs only the fixed part; a full page of 30 publishers costs 30 credits, which is held while the call runs), paid first from today's included credits (3,000 credits a day with the plan, 1,000 credits in a new account's free days; shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store whose apps to look at: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `query` | Yes | What to search: `{ v: 1, text?, filters? }`. |
| `sort` | No | Order of the results. Default: `shared_last`, the most apps first, with the accounts used by 20 companies or more (usually ad networks and intermediaries) after the rest. `installs_desc` is Play Store only. The filter catalog (subject `publishers`) lists the sorts of each store. |
| `cursor` | No | `nextCursor` of the previous page, to get the next one, with the same store, query and sort. Omit it (or null) for the first page. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### get_publisher

One ad publisher of a store by its `id` in search_publishers (`<network>:<account id>`) or, for Google, by any form of its id: the same totals plus, live, the number of apps using it (`liveApps`, the same count as search_apps with the `publisher` filter and `published: true`: without it, that search also returns apps no longer in the store), the companies with the most of those apps and their top categories. If no app of the store uses it, the call fails with `publisher_not_found` and nothing is charged. Costs 5 credits per call (1 credit if your account already paid for this publisher's details and they have not changed since), paid first from today's included credits (3,000 credits a day with the plan, 1,000 credits in a new account's free days; shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store whose apps to look at: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `publisherId` | Yes | The publisher: its `id` in search_publishers (`<network>:<account id>`, such as `google:pub-1234567890123450`) or, for Google, any form of its id alone (`pub-…`, an AdMob app id or an ad unit id). |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

## SDKs

### get_sdk_adoption

How many apps added and removed one SDK each month (any copy's id, as in list_sdks), from the change detection that re-analyzes app packages, so dates are detection dates. `monthly` runs from the first tracked month to the current one, and `coverage` gives the first month and the last day of the months with enough readings to count: February 2025 to now on the Play Store, August and September 2025 on the App Store. Months without enough change data across all SDKs have `added` and `removed` null, and `catchUp` marks the first month after such a gap, which also holds the changes of the gap. `appsNow` is the live count of get_sdk. Costs 8 credits per call (1.6 credits if your account already paid for this SDK's adoption and it has not changed since), paid first from today's included credits (3,000 credits a day with the plan, 1,000 credits in a new account's free days; shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the SDK: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `sdkId` | Yes | The SDK id (24 hexadecimal characters), as in list_sdks, search_sdks_catalog or the `sdk` filter. Any copy's id gives the whole SDK. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### list_sdk_changes

The latest apps where an SDK was detected for the first time (`kind: "added"`) or stopped being detected (`removed`), newest first, 30 per page, with each app's title, icon and, on the Play Store, installs (never contact data). Dates are detection dates. Without `since`/`until` it covers the last 365 days; a window can be up to 366 days. App Store readings go from August 13 to October 9, 2025: pass `until: "2025-10-31"` to get them. Pass `nextCursor` back as `cursor` for the next page; an empty page is not charged. For the monthly totals use get_sdk_adoption, and for an app get_app. Costs 3 credits per call plus 2 credits per app returned (a page with no changes is free; a full page of 30 apps costs 63 credits, which is held while the call runs), paid first from today's included credits (3,000 credits a day with the plan, 1,000 credits in a new account's free days; shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the SDK: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `sdkId` | Yes | The SDK id (24 hexadecimal characters), as in list_sdks, search_sdks_catalog or the `sdk` filter. Any copy's id gives the whole SDK. |
| `kind` | Yes | `added`: apps where the SDK was detected for the first time; `removed`: apps where it stopped being detected. |
| `since` | No | First UTC day, inclusive. Without dates: the last 365 days. |
| `until` | No | Last UTC day, inclusive. |
| `cursor` | No | `nextCursor` of the previous page. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### compare_sdks

2 to 4 SDKs of one store side by side: apps using each one now (the live count of get_sdk), apps that use each pair at the same time, and the monthly adoption of each one, as in get_sdk_adoption (on the App Store, only August and September 2025; `monthly` and `totals` are null when the history is not available). Two ids of the same SDK fail with `duplicate_sdk`. Costs 30 credits per call, paid first from today's included credits (3,000 credits a day with the plan, 1,000 credits in a new account's free days; shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the SDK: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `sdkIds` | Yes | 2 to 4 SDK ids (any copy's id, as in list_sdks), in the order to show them. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### list_sdks

Paid: the SDK catalog of a store with app counts, filters by category and usage, 30 per page. Build `query.filters` with the ops of list_filter_options with `subject: "sdks"`; pass `nextCursor` back as `cursor` for the next page (a follow-up page whose results no longer match the catalog is not charged and reports no rows and `total: 0`). For free name lookup use search_sdks_catalog. App Store copies of one SDK are merged (`alsoIds`); for apps using it use search_apps with the `sdk` filter (any id of the SDK works). Detection signatures are never returned. Costs 5 credits per call, paid first from today's included credits (3,000 credits a day with the plan, 1,000 credits in a new account's free days; shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store whose SDK catalog to list: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `query` | Yes | What to list: `{ v: 1, text?, filters? }`. |
| `sort` | No | Order of the results. Default: `installs_desc` on the Play Store and `apps_desc` on the App Store. `installs_desc` is Play Store only. The filter catalog (subject `sdks`) lists the sorts of each store. |
| `cursor` | No | `nextCursor` of the previous page, to get the next one, with the same store, query and sort. Omit it (or null) for the first page. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### get_sdk

One SDK (any copy's id, as in list_sdks or search_sdks_catalog) with description; the live app count (`liveApps`, the same count as search_apps with the `sdk` filter and `published: true`: without it, that search also returns apps no longer in the store) on Play Store and on merged App Store SDKs. If the store has no SDK with that id, the call fails with `sdk_not_found` and nothing is charged. Costs 5 credits per call (1 credit if your account already paid for this SDK's details and they have not changed since), paid first from today's included credits (3,000 credits a day with the plan, 1,000 credits in a new account's free days; shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the SDK: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `sdkId` | Yes | The SDK id (24 hexadecimal characters), as in list_sdks, search_sdks_catalog or the `sdk` filter. Any copy's id gives the whole SDK. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

## Radar: watch what changes

### follow_in_radar

Follow an app, a company or an SDK of either store, so its changes count in get_radar_summary and can be opened with list_radar_changes; that is free. It returns no data about the thing followed, only its name. An app: its own changes (listing, price, version, SDKs, permissions, countries, ranking, downloads and more). A company: apps that appear or go away, new SDKs in its apps, a new contact (never its value) and WhatsApp. An SDK: apps that add or drop it, from any of its copies (send any copy's id; it is stored under the main one). A keyword (`kind: "keyword"`, `id: "AR:mobile wallet"`, the country and the words people search): from today we search it in the store every day, using your account's credits, until you stop following it. Each day's order is kept: read it with the `keyword` filter of search_apps (with `day` for a past day), or how one app moved with `keywords` in get_app. Following something already followed is not an error. Up to 10,000 per account.

| Parameter | Required | Description |
| --- | --- | --- |
| `kind` | Yes | What to follow: `app`, `company`, `sdk` or `keyword`. |
| `store` | Yes | Store: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `id` | Yes | The bundle id or App Store number of the app, the developer id of the company, the SDK id (any copy's id), or for a keyword its country and the words people search, as in `AR:mobile wallet`. |

### follow_search_in_radar

Follow an app search (the `store` and `query` of search_apps; the order does not matter): once a day it runs again and each app that starts or stops matching it is a change (`search_entered` or `search_left`), counted in get_radar_summary and opened with list_radar_changes. The apps that match when you follow it are the starting point, not changes. The keywords of its `keyword` filters are read every day while you follow it, like a followed keyword (follow_in_radar). A search that matches more than 10,000 apps fails with `search_too_broad`: add filters. Following the same search again returns the one you have. Up to 100 per account; stop following one with unfollow_in_radar (`kind: "search"` and its `id`). Free, except for reading its keywords.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the search: `playstore` or `appstore`. |
| `query` | Yes | The search to follow, as in `search_apps`: `{ v: 1, text?, filters? }` or `{ operator: "and", value: [...] }`. The order does not matter. |
| `name` | No | A name to recognize it. Default: the text of the search, or the number of filters. |

### list_radar_searches

The app searches your account follows in Radar (follow_search_in_radar), oldest first: the query, when it last ran, how many apps matched, and its state (`ok`, `too_broad` while it matches more than 10,000 apps and records nothing, or `failed` when the last daily run failed; it runs again the next day). Free.

No parameters.

### unfollow_in_radar

Stop following an app, a company, an SDK, a keyword or a saved search in Radar (for an SDK, any copy's id works; for a search, the `id` of follow_search_in_radar, and its changes go with it). Changes already opened with list_radar_changes stay paid. Unfollowing something not followed is not an error. Free.

| Parameter | Required | Description |
| --- | --- | --- |
| `kind` | Yes | What is followed: `app`, `company`, `sdk`, `keyword` or a saved `search`. |
| `store` | Yes | Store: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `id` | Yes | The bundle id or App Store number of the app, the developer id of the company, the SDK id (any copy's id), the country and words of the keyword (`AR:mobile wallet`), or the id of the saved search. |

### list_radar_follows

Everything your account follows in Radar (follow_in_radar), newest first, 100 per page, with the name it had when followed. `paused` says why a followed keyword is not read today: `credits` (the account cannot pay for it), `cap` (its monthly spend cap was reached) or `inactive` (nobody used the account in 30 days); it is decided again every day and what was already read is kept. Pass `nextCursor` back as `cursor` for the next page. Free.

| Parameter | Required | Description |
| --- | --- | --- |
| `cursor` | No | `nextCursor` of the previous page. |

### get_radar_summary

How many changes what your account follows had since `since` (up to 90 days back; default 7 days): the total, by kind of change and by followed thing (the 100 with most changes). With `scope: "market"`, the same count for the whole market without following anything (the 10,000 biggest apps of each store), by kind, with an empty `byFollow`. It never returns the changes themselves: open them with list_radar_changes, with the same `since` and `scope`. Free.

| Parameter | Required | Description |
| --- | --- | --- |
| `scope` | No | `following` (default): what your account follows. `market`: without following anything, the changes of the 10,000 biggest apps of each store (by downloads on Google Play, by ratings on the App Store, also removed ones): `removed`, `returned`, `company`, `title`, `sdk_added`, `sdk_removed`; `byFollow` is then empty. |
| `since` | No | Count changes seen from this moment (at most 90 days back). Default: 7 days. |

### list_radar_changes

The changes of what your account follows, newest first, both stores together, up to 50 per page: what changed (`kind`), in which app or company (with its current name), about which SDK, app, country or saved search when it is a list change, the value before and after (for a new developer, their ids, with their names in `beforeName` and `afterName`), when it was seen (it happened between `previousSeenAt` and `seenAt`) and which followed things bring it. Contact changes never carry the value: open the contact with get_developer_contact. Filter by `since` (up to 90 days back; default 7 days), `store`, `kinds` or one followed thing (`follow`, also a saved search). Pass `nextCursor` back as `cursor` for the next page. get_radar_summary says for free how many there are. `repeated` marks a change your account had already opened. When your included credits, balance or spend caps do not cover a full page, the page is shorter (at least one change). With `scope: "market"`, the same for the whole market without following anything: the changes of the 10,000 biggest apps of each store (apps removed or back, a new developer, a new title, SDKs added or dropped), with an empty `follows`. Costs 1 credit per change returned (0.2 credits for one your account already opened; a page with no changes is free), paid first from today's included credits (3,000 credits a day with the plan, 1,000 credits in a new account's free days; shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `scope` | No | `following` (default): the changes of what your account follows. `market`: without following anything, the changes of the 10,000 biggest apps of each store (by downloads on Google Play, by ratings on the App Store, also removed ones): `removed`, `returned`, `company`, `title`, `sdk_added`, `sdk_removed`. `follow` does not apply to it. |
| `since` | No | Changes seen from this moment (at most 90 days back). Default: 7 days. |
| `store` | No | Only changes in this store. |
| `kinds` | No | Only these kinds of change. In a `countries` change, `after` lists the countries the app is now available in and `before` the ones it left. |
| `follow` | No | Only the changes of this followed app, company, SDK or saved search. |
| `cursor` | No | `nextCursor` of the previous page. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

## Your account

### list_charged_requests

Every request that went through billing on your account (all API keys, the MCP and the web app), newest first: when it ran, the action, the API key, whether it succeeded, where it was paid from (`included`, `credits` or `unlocked`) and what it cost (`chargedCredits` from your balance and `includedCredits` from the included credits, with the units per action in `lines`). `id` is the `usage.requestId` that the response of that request returned. Filter by `batchId` (one balance movement), `keyId`, `status` or a time range (`from` inclusive, `to` exclusive, ISO 8601); page with `cursor`. Requests show up here within a few seconds. Free.

| Parameter | Required | Description |
| --- | --- | --- |
| `batchId` | No | Only the requests of one balance movement: the `batchId` of a usage entry in the billing history. |
| `keyId` | No | Only the requests made with this API key (its id, as in `get_usage`). |
| `from` | No | Only requests at or after this time (ISO 8601). |
| `to` | No | Only requests before this time (ISO 8601). |
| `status` | No | Only successful (`ok`) or failed (`failed`, never charged) requests. |
| `cursor` | No | The `nextCursor` of the previous page, to get the next one. |
| `limit` | No | Requests per page, 1 to 100 (default 50). |

## Helpers, always on

### list_filter_options

Everything needed to build a valid search_apps query for a store: the filter ops (with their JSON Schema), limits, sorts and the closed vocabularies (categories, content ratings, permissions, regions). `subject` picks the search: `apps` (the default), `companies` for search_companies, `sdks` for list_sdks or `publishers` for search_publishers. Free.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store whose filters to list: playstore or appstore. |
| `subject` | No | Which search the filters are for: `apps` (search_apps, the default), `companies` (search_companies), `sdks` (list_sdks) or `publishers` (search_publishers). |

### search_sdks_catalog

Free: SDKs by name (the most used first), to get the ids for the `sdk` filter of search_apps. App Store copies of one SDK come once (`alsoIds`). For app counts, categories and filters use list_sdks.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store whose SDKs to search: `playstore` or `appstore`. |
| `q` | Yes | Part of the SDK name, 2 to 50 characters. |
| `limit` | No | How many SDKs to return, 1 to 20. The most used come first. |

### get_usage

Your plan state (`trial`: the free days of a new account, until `trialEndsAt`), today's included credits (used and daily amount, reset at UTC midnight; they are spent before your balance and do not carry over), your credit balance and how much of it was a gift (`giftCredits`: spent before the credits you bought, never refunded), the price of each action and the monthly spend caps in `spendLimits`: this API key's cap, spend and requests this month and the account's API & MCP cap and spend (null cap: no cap; they reset on the 1st at 00:00 UTC). A paid call that would go over a cap is refused with nothing charged. Every amount comes in credits (`balanceCredits`, 1,000 credits = $1) and in micro-dollars (`balanceMicros`, 1 credit = 1,000). Free.

No parameters.
