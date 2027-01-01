# Changelog

## 1.14.0

- New recipe: `publish-report`. It saves a finished report in the user's MobSI account and gives them the private preview, where only they can publish it. MobSI reviews it before it goes live. It also lists, opens, updates, hides and deletes saved reports.
- The recipes that end in a report save it at the end. A report with data that doesn't come from MobSI is saved only after a yes.
- The local server includes the report tools in the `account` group.

## 1.13.2

- Reports never include credits, prices or what the calls cost. The cost is only mentioned in the chat, before spending.

## 1.13.1

- Reports name every MobSI tool they used by its exact name, with the free ones and the ones without data included.

## 1.13.0

- `aso-report` reads the listing and the screenshots of each country with `country` in `get_app`, and collects keywords from the suggestions of the store with `list_keywords`.
- `aso-report`, `my-app-report` and `review-insights` narrow the reviews before asking for them, because each review returned is charged.
- The catalog and the tool docs are up to date with the server.

## 1.12.0

- `aso-report` and `my-app-report` take every fact from MobSI and never open store pages or search the web. What MobSI does not have is written as missing.
- Both reports end with the skill and each MobSI tool they used: what it gave, how many calls, the date and the cost.
- `aso-report` ranks keywords by the size of the apps at the top of the search, and gives the demand only when the user shares it.

## 1.11.0

- `aso-report` and `my-app-report` take the position in the store search from MobSI for any keyword, on Google Play and the App Store, and can follow a keyword day by day.
- The catalog and the tool docs are up to date with the server.

## 1.10.0

- `aso-report` covers the whole cycle: collecting and sorting keywords, positions and real rivals, texts for each store, icon and screenshots with a brief for the designer, A/B tests, ratings and reviews, featuring, and a plan with hypotheses and KPIs.

## 1.9.0

- `aso-report` shows the visibility by range of position, groups the keywords and gives a plan in three rounds.

## 1.8.0

- `aso-report` is rebuilt: real searches taken from the suggestions of the store, positions of the app and all its rivals by country, the listing compared with its images, what reviews say, new texts ready to copy and a plan to measure them.

## 1.7.0

- New recipe: `aso-report`, with exact positions in store searches and charts, the competition for each word and what to change in the listing.
- `my-app-report` takes the positions from MobSI first, with the `keyword_asc` and `ranking_asc` sorts.

## 1.6.0

- `my-app-report` shows the position of the app and its competitors in the store search, for their names and for searches without a brand.

## 1.5.1

- `my-app-report` works for apps without charts, release date or written reviews, and compares the money per user.

## 1.5.0

- New recipe: `my-app-report`, a full report of one app from its id.

## 1.4.0

- New recipe: `transferred-apps`, for apps that moved to another developer account.

## 1.3.0

- Five recipes: `review-insights`, `fastest-growing`, `app-ideas`, `ad-accounts` and `share-card`.
- The tool catalog includes `search_reviews`, `search_publishers` and `get_publisher`.
- The other recipes cover stuck install counters, launches compared at the same age and apps with similar names.

## 1.2.0

- Four recipes that end in a post ready to share: `top-earners`, `removed-apps`, `breakout-hits` and `app-battle`.

## 1.1.0

- The Claude Code plugin offers the MobSI sign-in in the first session after installing it.

## 1.0.0

First version.

- Local server that connects any MCP client to the hosted MobSI server, with `--toolsets`, `--free-only` and `--check`.
- Hosted server with OAuth sign-in for Claude, ChatGPT and other clients, or an API key.
- Claude Code plugin with four recipes: `find-app-leads`, `app-teardown`, `sdk-market` and `app-watch`.
- Setup guides for each client and examples in JavaScript and Python.
