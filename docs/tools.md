# Tools

Generated from the tool catalog of this version. Your client always gets the live descriptions from the server, and `get_usage` returns the current prices.

## Apps

### search_apps

Search Play Store or App Store apps by text and filters, sorted, 30 apps per page. Build `query.filters` with the ops, limits and values of list_filter_options. Pass `nextCursor` back as `cursor` for the next page. Results never include full contact values: `contactPreview` shows a masked email, phone and website domain (like `su••••@tr••••.com`). Pass `include: ["contact"]` to get each app's full contact in `contact` (one charge per developer the call unlocks for your account, see below). Costs $0.003 per call plus $0.0009 per app returned ($0.00009 for an app your account already paid for in a search, if its data has not changed since; a search with no results costs only the fixed part; a full page of 30 apps costs $0.03, which is held while the call runs), paid first from today's included credits ($0.50 a day with the plan, shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged. With `include: ["contact"]`: plus $0.005 for each developer whose contact this call unlocks for your account, always from your prepaid credits (never the included credits); contacts already unlocked, and apps with no contact, are free. Up to $0.15 is held while the call runs and what is not delivered is returned at once (`usage.chargedMicros` is what you paid).

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store to search: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `query` | Yes | What to search: `{ v: 1, text?, filters? }`. |
| `sort` | No | Order of the results. Default: `relevance` with `text`; without it, `mau_desc` on the Play Store and `reviews_desc` on the App Store. The filter catalog lists the sorts of each store. |
| `cursor` | No | `nextCursor` of the previous page, to get the next one, with the same store, query and sort. Omit it (or null) for the first page. |
| `include` | No | Extra data to include, each charged per item actually delivered. `"contact"`: the full developer contact of each app (email, phones, website, address, legal data), charged once per developer this request unlocks for your account; apps already unlocked, or with no contact, are not charged. Never paid from the included credits: the maximum (one contact per app) is held from your balance and what is not delivered is returned at once. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### get_app

Full data of one app: store listing, ratings, audience estimates (monthly and daily users, ad revenue and CPM), whether it is still published, permissions, the SDKs it uses and, on the Play Store, its ad networks (from app-ads.txt) and the apps the store recommends with it. With `include: ["contact"]` it also brings the developer's full contact (`contact`) and unlocks that developer for your account. Identify it by `bundleId`, or by `trackId` on the App Store. `sdks.items` has one entry per SDK of the store's SDK catalog (copies of the same SDK merged, sorted by name; any id works in the `sdk` filter of search_apps and in get_sdk); `sdks.unresolved` counts detected ids the catalog does not have, and `sdks.status` is `catalog_unavailable` (with no items) when the catalog could not be read, which does not fail the call. Costs $0.005 per call ($0.0005 if your account already paid for this app's details and its data has not changed since), paid first from today's included credits ($0.50 a day with the plan, shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged. With `include: ["contact"]`: plus $0.005 for each developer whose contact this call unlocks for your account, always from your prepaid credits (never the included credits); contacts already unlocked, and apps with no contact, are free. Up to $0.005 is held while the call runs and what is not delivered is returned at once (`usage.chargedMicros` is what you paid).

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the app: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `app` | Yes | The app: `{ bundleId }` on the Play Store, `{ trackId }` on the App Store. |
| `include` | No | Extra data to include, each charged per item actually delivered. `"contact"`: the full developer contact of each app (email, phones, website, address, legal data), charged once per developer this request unlocks for your account; apps already unlocked, or with no contact, are not charged. Never paid from the included credits: the maximum (one contact per app) is held from your balance and what is not delivered is returned at once. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### get_app_audience

The stored ad-inventory audience of one app: the forecast an ad network gave when we last analyzed the app (`analyzedAt`), with estimated monthly users, forecast ad impressions, average CPM and estimated gross ad spend (not the app's earnings), and how the impressions split by country (top 20), gender, age, device, ad content type and ad format. Shares are of all the app's impressions; `otherShare` is the part the network does not break down. `categories` are the IAB categories of the ad inventory, not the app's store category. When there is nothing to show, `status` is `empty` and nothing is charged. For the app itself use get_app. Costs $0.015 per call ($0.0015 if your account already paid for this app's audience and it has not changed since), paid first from today's included credits ($0.50 a day with the plan, shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the app: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `app` | Yes | The app: `{ bundleId }` on the Play Store, `{ trackId }` on the App Store. |
| `include` | No | Extra data to include, each charged per item actually delivered. `"contact"`: the full developer contact of each app (email, phones, website, address, legal data), charged once per developer this request unlocks for your account; apps already unlocked, or with no contact, are not charged. Never paid from the included credits: the maximum (one contact per app) is held from your balance and what is not delivered is returned at once. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### get_app_videos

YouTube videos of one app, most viewed first (up to 10): title, channel, date, duration and views, and why each one is the app's (`match`): its description links to the app in the store (`link`), or it is the video the developer put on the Google Play listing (`promo`). A video that only names the app is never counted. `count` and `views` cover all the videos found, `checkedAt` is when YouTube was last searched (every 30 days, only for the biggest apps of each store). `status` is `none` when no video is the app's and `not_checked` when it has not been searched yet; neither is charged. When your included credits, balance or spend caps do not cover every video, fewer are listed (at least one). For the app itself use get_app. Costs $0.0009 per video returned (an app with no videos is free), paid first from today's included credits ($0.50 a day with the plan, shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the app: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `app` | Yes | The app: `{ bundleId }` on the Play Store, `{ trackId }` on the App Store. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### request_sdk_analysis

Ask for the SDKs of one app to be analyzed again from its latest version in the store. It runs in the background and usually takes a few minutes: the call returns the request (`status` `queued`), follow it with get_sdk_analysis_status, and the account gets an email when it ends. When it is `done`, get_app shows the new SDKs and `sdkAnalysis` says when and which version. While a request for the app is `queued` or `running`, calling again returns it and is not charged; an account can have up to 20 of them at once (more fail with `sdk_analysis_limit`). Fails with `not_available` when new analyses cannot be requested for the store. Costs $0.05 per call, always from your prepaid credits (never from the included credits). Failed calls are not charged. If the analysis itself fails, what it cost goes back to your balance.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the app: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `app` | Yes | The app: `{ bundleId }` on the Play Store, `{ trackId }` on the App Store. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### get_sdk_analysis_status

Free: the latest SDK analysis your account requested for one app with request_sdk_analysis (`queued`, `running`, `done` or `failed`, with its dates), or null if none, and whether new analyses can be requested for the store (`available`). A `failed` request says whether its cost is already back on your balance (`refunded`).

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the app: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `app` | Yes | The app: `{ bundleId }` on the Play Store, `{ trackId }` on the App Store. |

### get_app_downloads

The store counter of one app over time: on the Play Store the exact install counter and the ratings count, on the App Store the review count (the App Store does not publish downloads; `metric` says which). `daily` has every UTC day of the last 2 years up to the last reading (`total: null` on days without one; the growth of those days shows in the next reading), and `monthly` the last reading of every month since the first one. Daily readings start in September 2026; older months have a few readings each. `markers` are the release and last update dates. If there are no readings for the app, the call fails with `no_history` (or `app_not_found`) and nothing is charged. For the app itself use get_app. Costs $0.008 per call ($0.0008 if your account already paid for this app's download history and it has not changed since), paid first from today's included credits ($0.50 a day with the plan, shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the app: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `app` | Yes | The app: `{ bundleId }` on the Play Store, `{ trackId }` on the App Store. |
| `include` | No | Extra data to include, each charged per item actually delivered. `"contact"`: the full developer contact of each app (email, phones, website, address, legal data), charged once per developer this request unlocks for your account; apps already unlocked, or with no contact, are not charged. Never paid from the included credits: the maximum (one contact per app) is held from your balance and what is not delivered is returned at once. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### list_keywords

Free: the keywords tracked in a country that have apps ranked in their latest daily store search, for the `keyword` filter of search_apps (only these match anything). Alphabetical; with `q`, those containing the text, the ones that start with it first. Empty until keyword ranks are part of the app records.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store whose keywords to list: `playstore` or `appstore`. |
| `country` | Yes | Market of the searches, as in the `keyword` filter (Play Store has no `CN`). |
| `q` | No | Only keywords that contain this text (case and extra spaces ignored). Those that start with it come first. |
| `limit` | No | How many keywords to return, 1 to 1000, in alphabetical order. |

## Companies and contacts

### search_companies

Search Play Store or App Store developers (companies) by name, or by developer id, with filters, sorted, 30 per page. Build `query.filters` with the ops of list_filter_options with `subject: "companies"`. Pass `nextCursor` back as `cursor` for the next page; a follow-up page whose records all turn out unreadable is not charged and reports no rows and `total: 0`. Rows carry presence flags from the company record (`contactAvailable`), never contact values. Company totals are stored with the company record and refreshed separately from the apps; App Store totals count about 0.4% duplicate records, which are returned once. For one company's live totals use get_company, and for its apps search_apps with the `developerId` filter. Costs $0.003 per call plus $0.0009 per company returned ($0.00009 for a company your account already paid for in a search, if its data has not changed since; a search with no results costs only the fixed part; a full page of 30 companies costs $0.03, which is held while the call runs), paid first from today's included credits ($0.50 a day with the plan, shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store whose developers to search: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `query` | Yes | What to search: `{ v: 1, text?, filters? }`. |
| `sort` | No | Order of the results. Default: `relevance` with `text`, `mau_desc` without it. `installs_desc` and `revenue_desc` are Play Store only. The filter catalog (subject `companies`) lists the sorts of each store. |
| `cursor` | No | `nextCursor` of the previous page, to get the next one, with the same store, query and sort. Omit it (or null) for the first page. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### get_company

One developer (company) by `developerId` (the `developerId` of search_companies or an app's `developer.id`: on the Play Store the id as in the developer page URL, sent as is; on the App Store the numeric id). Stored company totals and LinkedIn data, plus live totals from its apps; `profile` is `apps_only` when the store has no company record. `contactAvailable` and `contactSource` say which contact fields exist and where a contact would come from, never their values. If the store has neither a company record nor apps for the id, the call fails with `developer_not_found` and nothing is charged. For its apps use search_apps with the `developerId` filter. Costs $0.005 per call ($0.0005 if your account already paid for this company's details and they have not changed since), paid first from today's included credits ($0.50 a day with the plan, shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the developer: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `developerId` | Yes | The developer id: on the Play Store, the `id` of the developer page URL, sent as is (such as `Google+LLC` or a 19-digit number); on the App Store, the numeric id of apps.apple.com/developer/id… (1 to 15 digits). |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### get_developer_contact

The published contact (email, phones, website, address, legal data) of a developer, by one of its apps (`app`) or by its id (`developerId`, as in search_companies): pass exactly one. The first call unlocks the developer for your account (all its apps) and later calls, by any of its apps or by its id, return it again for free (`usage.funding` is `unlocked`). By `developerId` the contact comes from the current listing of its most complete app, with what that one lacks taken from its other apps (`source: "app"`), or, when none of its apps has one, from the company record (`source: "company_record"`, which may be older). If there is no contact, the call fails with `no_contact` and nothing is charged. With `onlyIfUnlocked: true` it only answers when it is already unlocked. Costs $0.005 per call, always from your prepaid credits (never from the included credits). Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the app or developer: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `app` | No | The app: `{ bundleId }` on the Play Store, `{ trackId }` on the App Store. Pass either `app` or `developerId`. |
| `developerId` | No | The developer id: on the Play Store, the `id` of the developer page URL, sent as is (such as `Google+LLC` or a 19-digit number); on the App Store, the numeric id of apps.apple.com/developer/id… (1 to 15 digits). Use it instead of `app` to get the contact of a developer (company) directly. |
| `onlyIfUnlocked` | No | true: answer only if the contact is already unlocked for your account (free); otherwise fail with `not_unlocked` and charge nothing. Omitted or false: buy it if it is not unlocked yet. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

## SDKs

### get_sdk_adoption

Play Store only: how many apps added and removed one SDK each month (any copy's id, as in list_sdks), from the change detection that re-analyzes app packages, so dates are detection dates. `monthly` runs from the first tracked month (February 2025) to the current one; months without any change data for any SDK have `added` and `removed` null, and `catchUp` marks the first month after such a gap, which also holds the changes of the gap. `appsNow` is the live count of get_sdk. App Store calls fail with `not_available` and nothing is charged. Costs $0.008 per call ($0.0008 if your account already paid for this SDK's adoption and it has not changed since), paid first from today's included credits ($0.50 a day with the plan, shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the SDK: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `sdkId` | Yes | The SDK id (24 hexadecimal characters), as in list_sdks, search_sdks_catalog or the `sdk` filter. Any copy's id gives the whole SDK. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### list_sdk_changes

Play Store only: the latest apps where an SDK was detected for the first time (`kind: "added"`) or stopped being detected (`removed`), newest first, 30 per page, with each app's title, icon and store installs (never contact data). Dates are detection dates. Without `since`/`until` it covers the last 365 days; a window can be up to 366 days. Pass `nextCursor` back as `cursor` for the next page; an empty page is not charged. For the monthly totals use get_sdk_adoption, and for an app get_app. Costs $0.003 per call plus $0.0009 per app returned (a page with no changes is free; a full page of 30 apps costs $0.03, which is held while the call runs), paid first from today's included credits ($0.50 a day with the plan, shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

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

2 to 4 SDKs of one store side by side: apps using each one now (the live count of get_sdk), apps that use each pair at the same time, and on the Play Store the monthly adoption of each one, as in get_sdk_adoption (`monthly` and `totals` are null on the App Store). Two ids of the same SDK fail with `duplicate_sdk`. Costs $0.03 per call, paid first from today's included credits ($0.50 a day with the plan, shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the SDK: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `sdkIds` | Yes | 2 to 4 SDK ids (any copy's id, as in list_sdks), in the order to show them. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### list_sdks

Paid: the SDK catalog of a store with app counts, filters by category and usage, 30 per page. Build `query.filters` with the ops of list_filter_options with `subject: "sdks"`; pass `nextCursor` back as `cursor` for the next page (a follow-up page whose results no longer match the catalog is not charged and reports no rows and `total: 0`). For free name lookup use search_sdks_catalog. App Store copies of one SDK are merged (`alsoIds`); for apps using it use search_apps with the `sdk` filter (any id of the SDK works). Detection signatures are never returned. Costs $0.005 per call, paid first from today's included credits ($0.50 a day with the plan, shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store whose SDK catalog to list: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `query` | Yes | What to list: `{ v: 1, text?, filters? }`. |
| `sort` | No | Order of the results. Default: `installs_desc` on the Play Store and `apps_desc` on the App Store. `installs_desc` is Play Store only. The filter catalog (subject `sdks`) lists the sorts of each store. |
| `cursor` | No | `nextCursor` of the previous page, to get the next one, with the same store, query and sort. Omit it (or null) for the first page. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

### get_sdk

One SDK (any copy's id, as in list_sdks or search_sdks_catalog) with description; the live app count (`liveApps`, the same count as search_apps with the `sdk` filter) on Play Store and on merged App Store SDKs. If the store has no SDK with that id, the call fails with `sdk_not_found` and nothing is charged. Costs $0.005 per call ($0.0005 if your account already paid for this SDK's details and they have not changed since), paid first from today's included credits ($0.50 a day with the plan, shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the SDK: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `sdkId` | Yes | The SDK id (24 hexadecimal characters), as in list_sdks, search_sdks_catalog or the `sdk` filter. Any copy's id gives the whole SDK. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

## Radar: watch what changes

### follow_in_radar

Follow an app, a company or an SDK of either store, so its changes count in get_radar_summary and can be opened with list_radar_changes. Free. It returns no data about the thing followed, only its name. An app: its own changes (listing, price, version, SDKs, permissions, countries, ranking, downloads and more). A company: apps that appear or go away, new SDKs in its apps, a new contact (never its value) and WhatsApp. An SDK: apps that add or drop it, from any of its copies (send any copy's id; it is stored under the main one). Following something already followed is not an error. Up to 10,000 per account.

| Parameter | Required | Description |
| --- | --- | --- |
| `kind` | Yes | What to follow: `app`, `company` or `sdk`. |
| `store` | Yes | Store: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `id` | Yes | The bundle id or App Store number of the app, the developer id of the company, or the SDK id (any copy's id). |

### follow_search_in_radar

Follow an app search (the `store` and `query` of search_apps; the order does not matter): once a day it runs again and each app that starts or stops matching it is a change (`search_entered` or `search_left`), counted in get_radar_summary and opened with list_radar_changes. The apps that match when you follow it are the starting point, not changes. A search that matches more than 10,000 apps fails with `search_too_broad`: add filters. Following the same search again returns the one you have. Up to 100 per account; stop following one with unfollow_in_radar (`kind: "search"` and its `id`). Free.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store of the search: `playstore` or `appstore`. |
| `query` | Yes | The search to follow, as in `search_apps`: `{ v: 1, text?, filters? }`. The order does not matter. |
| `name` | No | A name to recognize it. Default: the text of the search, or the number of filters. |

### list_radar_searches

The app searches your account follows in Radar (follow_search_in_radar), oldest first: the query, when it last ran, how many apps matched, and its state (`ok`, `too_broad` while it matches more than 10,000 apps and records nothing, or `failed` when the last daily run failed; it runs again the next day). Free.

No parameters.

### unfollow_in_radar

Stop following an app, a company, an SDK or a saved search in Radar (for an SDK, any copy's id works; for a search, the `id` of follow_search_in_radar, and its changes go with it). Changes already opened with list_radar_changes stay paid. Unfollowing something not followed is not an error. Free.

| Parameter | Required | Description |
| --- | --- | --- |
| `kind` | Yes | What is followed: `app`, `company`, `sdk` or a saved `search`. |
| `store` | Yes | Store: `playstore` (Google Play) or `appstore` (Apple App Store). |
| `id` | Yes | The bundle id or App Store number of the app, the developer id of the company, the SDK id (any copy's id), or the id of the saved search. |

### list_radar_follows

Everything your account follows in Radar (follow_in_radar), newest first, 100 per page, with the name it had when followed. Pass `nextCursor` back as `cursor` for the next page. Free.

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

The changes of what your account follows, newest first, both stores together, up to 50 per page: what changed (`kind`), in which app or company (with its current name), about which SDK, app, country or saved search when it is a list change, the value before and after, when it was seen (it happened between `previousSeenAt` and `seenAt`) and which followed things bring it. Contact changes never carry the value: open the contact with get_developer_contact. Filter by `since` (up to 90 days back; default 7 days), `store`, `kinds` or one followed thing (`follow`, also a saved search). Pass `nextCursor` back as `cursor` for the next page. get_radar_summary says for free how many there are. `repeated` marks a change your account had already opened. When your included credits, balance or spend caps do not cover a full page, the page is shorter (at least one change). With `scope: "market"`, the same for the whole market without following anything: the changes of the 10,000 biggest apps of each store (apps removed or back, a new developer, a new title, SDKs added or dropped), with an empty `follows`. Costs $0.001 per change returned ($0.0001 for one your account already opened; a page with no changes is free), paid first from today's included credits ($0.50 a day with the plan, shared by every paid call except contacts and SDK analyses) and then from your prepaid credits. Failed calls are not charged.

| Parameter | Required | Description |
| --- | --- | --- |
| `scope` | No | `following` (default): the changes of what your account follows. `market`: without following anything, the changes of the 10,000 biggest apps of each store (by downloads on Google Play, by ratings on the App Store, also removed ones): `removed`, `returned`, `company`, `title`, `sdk_added`, `sdk_removed`. `follow` does not apply to it. |
| `since` | No | Changes seen from this moment (at most 90 days back). Default: 7 days. |
| `store` | No | Only changes in this store. |
| `kinds` | No | Only these kinds of change. |
| `follow` | No | Only the changes of this followed app, company, SDK or saved search. |
| `cursor` | No | `nextCursor` of the previous page. |
| `idempotencyKey` | No | Optional. A new unique value (a UUID) per call. Retrying with the same key and the same arguments within 24 hours returns the first successful result without charging again. Never reuse a key for a different call. |

## Your account

### list_charged_requests

Every request that went through billing on your account (all API keys, the MCP and the web app), newest first: when it ran, the action, the API key, whether it succeeded, where it was paid from (`included`, `credits` or `unlocked`) and what it cost (`chargedMicros` from your balance and `includedMicros` from the included credits, with the units per action in `lines`). `id` is the `usage.requestId` that the response of that request returned. Filter by `batchId` (one balance movement), `keyId`, `status` or a time range (`from` inclusive, `to` exclusive, ISO 8601); page with `cursor`. Requests show up here within a few seconds. Free.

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

Everything needed to build a valid search_apps query for a store: the filter ops (with their JSON Schema), limits, sorts and the closed vocabularies (categories, content ratings, permissions, regions). `subject` picks the search: `apps` (the default), `companies` for search_companies or `sdks` for list_sdks. Free.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store whose filters to list: playstore or appstore. |
| `subject` | No | Which search the filters are for: `apps` (search_apps, the default), `companies` (search_companies) or `sdks` (list_sdks). |

### search_sdks_catalog

Free: SDKs by name (the most used first), to get the ids for the `sdk` filter of search_apps. App Store copies of one SDK come once (`alsoIds`). For app counts, categories and filters use list_sdks.

| Parameter | Required | Description |
| --- | --- | --- |
| `store` | Yes | Store whose SDKs to search: `playstore` or `appstore`. |
| `q` | Yes | Part of the SDK name, 2 to 50 characters. |
| `limit` | No | How many SDKs to return, 1 to 20. The most used come first. |

### get_usage

Your plan state, today's included credits (used and daily amount in micro-dollars, reset at UTC midnight; they are spent before your balance and do not carry over), your credit balance, the price of each action and the monthly spend caps in `spendLimits`: this API key's cap, spend and requests this month and the account's API & MCP cap and spend (null cap: no cap; they reset on the 1st at 00:00 UTC). A paid call that would go over a cap is refused with nothing charged. Free.

No parameters.
