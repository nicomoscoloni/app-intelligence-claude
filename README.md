<p align="center">
  <img src="assets/app-intelligence-header.gif" width="100%" alt="App Intelligence for Claude. See inside any app, just ask Claude: which apps were removed last week, which drama apps make the most money and which SDK is best for my app">
</p>

<h1 align="center">App Intelligence for Claude</h1>

<p align="center">
  <b>Research any mobile app by asking Claude.</b><br>
  SDKs, audience, downloads, rankings and changes, on Google Play and the App Store.
</p>

<p align="center">
  <a href="https://github.com/nicomoscoloni/app-intelligence-claude/stargazers"><img src="https://img.shields.io/github/stars/nicomoscoloni/app-intelligence-claude?style=flat-square&color=29a678" alt="GitHub stars"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-29a678?style=flat-square" alt="MIT license"></a>
  <a href="https://modelcontextprotocol.io"><img src="https://img.shields.io/badge/MCP-server-29a678?style=flat-square" alt="MCP server"></a>
  <img src="https://img.shields.io/badge/stores-Google%20Play%20%2B%20App%20Store-29a678?style=flat-square" alt="Google Play and App Store">
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> ·
  <a href="#what-you-can-ask">What you can ask</a> ·
  <a href="#recipes">Recipes</a> ·
  <a href="#an-alternative-to-similarweb-sensor-tower-and-appmagic">Compare</a> ·
  <a href="#set-it-up-in-your-client">All clients</a> ·
  <a href="#all-the-tools">Tools</a> ·
  <a href="#faq">FAQ</a>
</p>

---

**App Intelligence for Claude is an open source MCP server for mobile app intelligence.** It connects Claude Code to data about Android and iOS apps: the SDKs inside them, their audience, their downloads, their store rankings and the companies behind them. Use it for competitor analysis, SDK detection, ASO, market research and sales prospecting.

**Looking for an alternative to Similarweb, Sensor Tower or AppMagic for mobile app research?** The plugin is open source and free to install. The data comes from [MobSI](https://app.mobsi.store), with free and paid tools, so you need a MobSI account: [creating one is free](https://data.mobsi.store/sign-up) and needs no card. See [how it compares](#an-alternative-to-similarweb-sensor-tower-and-appmagic).

This is not an official Anthropic product.

## Quick start

**Claude Code**, with the server and fifteen ready-made recipes:

```
/plugin marketplace add nicomoscoloni/app-intelligence-claude
/plugin install mobsi@mobsi
```

Start a new session and Claude asks you to create your free MobSI account: enter `/mcp`, choose mobsi and sign up in the browser.

**Free for 7 days, no card needed:**

1. **Sign up** with your email or with Google, select **Allow** and go back to Claude. You can ask right away.
2. **Use 1,000 credits ($1) every day**, enough for many questions. They are shared with the MobSI web app and renew at 00:00 UTC. If they run out, wait for the next day or add balance.
3. **Confirm your email after 24 hours.** Open the link MobSI sends you to keep going. With Google there is nothing to confirm.
4. **After 7 days, keep going with the API & MCP plan**, $5 a month with 3,000 credits every day. Claude gets the payment link and shows it to you.

**Claude on the web, desktop or mobile:** open **Customize → Connectors → Add custom connector** and enter `https://mcp.mobsi.store`. If it asks for the authentication, choose **Sign in now**, then select **Connect** and sign in to MobSI, or [create your free account](https://data.mobsi.store/sign-up) first.

**ChatGPT, Cursor, VS Code, Codex, Gemini CLI and others:** see [Set it up in your client](#set-it-up-in-your-client).

Now ask something:

> Which SDKs does the Duolingo Android app use, and in which countries are its users?

## Why use it

An app's store page shows its description and its rating. It doesn't show which analytics, ads or payment SDKs are inside, where its users are, or what the team changed last week. Finding out usually means several tools, a few exports and a spreadsheet.

With App Intelligence you ask in plain language. Claude picks the tools, combines the answers and tells you which numbers are estimates.

| You want to know | Looking it up by hand | With App Intelligence for Claude |
| --- | --- | --- |
| Which SDKs an app uses | Download the package and inspect it | Ask for the app by name |
| How a competitor is growing | Write down its installs every week | Ask for its history by day and by month |
| Who dropped a rival SDK | Hard to see from outside | Ask for the apps that removed it |
| What changed in five apps | Open five store pages and compare | Follow them once and ask what is new |

## What you can ask

These are example questions. Replace the names with the apps, SDKs and countries you care about.

### Analyze a competitor

> Compare these three language apps: installs, growth, audience by country and main SDKs. What does each one have that the others lack?

### Detect the SDKs in an app

> Which analytics, attribution and ad SDKs does this app use? Here is its Google Play link.

### Find customers for your SDK

> Find finance apps in Brazil with over a million installs that show ads but don't use AppLovin. Who should I write to?

### See who is winning a market

> Compare RevenueCat and Adapty on Google Play: how many apps use each one, how many use both, and who gained more apps this year?

### Research an app category

> Which are the biggest meditation apps on the App Store, which companies make them, and in which countries are they strongest?

### Read what users say

> What do people complain about in the reviews of this app? Which of those complaints does its main rival not have?

### Watch for changes

> Follow our five competitors. What did they change since last Monday?

## What you get

| Area | What it covers | Google Play | App Store |
| --- | --- | :---: | :---: |
| **App profile** | Listing, ratings, permissions and estimated users | ✅ | ✅ |
| **SDKs** | The SDKs found inside the app, and which apps use each one | ✅ | ✅ |
| **SDK trends** | Apps that added or removed an SDK, month by month | ✅ | — |
| **Audience** | Estimated split by country, gender, age and device | ✅ | ✅ |
| **Growth** | Store counters over time | Installs | Reviews |
| **Reviews** | The text of store reviews, by words, stars, date and language or country | ✅ | ✅ |
| **Ad accounts** | The accounts an app uses in ad networks, and the other apps that share them | ✅ | ✅ |
| **Companies** | Who is behind an app, its other apps and its published contact | ✅ | ✅ |
| **Radar** | Changes in the apps, companies, SDKs and searches you follow | ✅ | ✅ |

Not every app has every piece of data. When something is missing, it means "no data", not zero.

## Recipes

Recipes are [Agent Skills](https://agentskills.io) that teach your agent to do a whole job with these tools, in the right order and without waste.

| Recipe | Use it to | Try saying |
| --- | --- | --- |
| [**my-app-report**](skills/my-app-report/SKILL.md) | Get the full picture of one app from its id: growth, updates, rivals, search positions, audience and reviews | *"Give me a full report of com.example.app"* |
| [**app-teardown**](skills/app-teardown/SKILL.md) | Analyze an app next to its competitors | *"Do a teardown of this app"* |
| [**find-app-leads**](skills/find-app-leads/SKILL.md) | Turn your ideal customer into a list of apps, with a reason to contact each one | *"Find apps that need our SDK"* |
| [**sdk-market**](skills/sdk-market/SKILL.md) | Measure which SDKs are winning and losing apps | *"Who is gaining share in attribution?"* |
| [**app-watch**](skills/app-watch/SKILL.md) | Follow competitors and sum up what changed | *"What's new with the apps I follow?"* |
| [**review-insights**](skills/review-insights/SKILL.md) | Read what users complain about, in one app or in the whole store | *"What do users hate about this app?"* |
| [**app-ideas**](skills/app-ideas/SKILL.md) | Find apps that earn, are simple to build and where newcomers get in | *"Which profitable apps are easy to replicate?"* |
| [**transferred-apps**](skills/transferred-apps/SKILL.md) | Find apps that moved to another developer account, a sign of a possible sale | *"Which apps were sold last week?"* |
| [**ad-accounts**](skills/ad-accounts/SKILL.md) | Find the apps and developers that share an ad account | *"Which other apps use this AdMob id?"* |

### Made to share

These end in a post you can publish, with the source and the limits of the data in the last line.

| Recipe | Use it to | Try saying |
| --- | --- | --- |
| [**top-earners**](skills/top-earners/SKILL.md) | Rank the apps that make the most money in a niche | *"Which short-drama apps make the most money?"* |
| [**removed-apps**](skills/removed-apps/SKILL.md) | Find the big apps that just left the store | *"Which popular apps were just removed from Google Play?"* |
| [**breakout-hits**](skills/breakout-hits/SKILL.md) | Find new apps and games that are already in the top charts | *"Which brand-new games are already in the top charts?"* |
| [**app-battle**](skills/app-battle/SKILL.md) | Put two rivals head to head, with a scorecard | *"Duolingo vs Babbel: who wins?"* |
| [**fastest-growing**](skills/fastest-growing/SKILL.md) | See who gained the most installs this week | *"Which AI app is growing the fastest?"* |
| [**share-card**](skills/share-card/SKILL.md) | Turn any result into an image and a text for social media | *"Make an image of this for X"* |

The Claude Code plugin includes all fifteen. In other agents that support skills, add them with:

```bash
npx skills add nicomoscoloni/app-intelligence-claude -g
```

That command adds the recipes only, so connect the server too.

## An alternative to Similarweb, Sensor Tower and AppMagic

App Intelligence for Claude starts from a question in your chat instead of a dashboard. It covers mobile apps only, and it doesn't replace everything these platforms do:

| Tool | What it is known for | Choose it when | Choose App Intelligence for Claude when |
| --- | --- | --- | --- |
| [**Similarweb**](https://www.similarweb.com) | Website traffic, plus app intelligence that includes the former 42matters | You need web traffic, or web and app data together | You only research apps and want to ask in plain language |
| [**Sensor Tower**](https://sensortower.com) | Download and revenue estimates and ad creatives. It acquired data.ai in 2024 | You need revenue estimates that include purchases, or the ads a company runs | You want to ask about SDKs, audience and changes without leaving Claude |
| [**AppMagic**](https://appmagic.rocks) | Download and revenue estimates for mobile apps and games, and for Steam. Part of Sensor Tower since 2026 | You need revenue estimates, or you also follow PC games | You want SDKs, audience and changes in one chat |
| [**AppTweak**](https://www.apptweak.com) | ASO: keyword research and rankings | Keywords are your main job | You care more about what is inside an app and who makes it |
| [**Appfigures**](https://appfigures.com) | Analytics for your own apps, plus market research | You want to track your own sales and reviews | You research apps that aren't yours |

Several of these also connect to AI assistants through their own MCP servers, usually for their customers.

**What is free and what isn't:** the code is open source under the [MIT license](LICENSE) and free to install and change. The data is a hosted service from MobSI: a new account uses it free for 7 days, with 1,000 credits ($1) every day and no card. After that, it needs a paid plan.

**What it doesn't have:** website traffic, revenue from purchases and subscriptions, and ad creatives.

Compared in December 2026 with what each company publishes. Products change, so check their sites, and [tell us](https://github.com/nicomoscoloni/app-intelligence-claude/issues) if something is out of date. All names belong to their owners, and none of these companies is related to this project.

## Set it up in your client

There is nothing to install: the server is hosted at `https://mcp.mobsi.store`. Clients that support OAuth sign in with your MobSI account. The others use an API key. If you don't have an account, [create one for free](https://data.mobsi.store/sign-up), with no card.

### Sign in with your account

<details open>
<summary><b>Claude Code</b></summary>

```bash
claude mcp add --transport http --scope user mobsi https://mcp.mobsi.store
claude mcp login mobsi
```

This connects the server only. The [plugin](#quick-start) also brings the recipes.

</details>

<details>
<summary><b>Claude</b> (web, desktop and mobile)</summary>

1. Open **Customize → Connectors → Add custom connector**.
2. Name it MobSI, enter `https://mcp.mobsi.store` as the URL and choose **Sign in now** if it asks for the authentication.
3. Select **Connect**, sign in to MobSI and allow access.

</details>

<details>
<summary><b>ChatGPT</b></summary>

In ChatGPT on the web:

1. Open **Plugins**, select **+** and then **Add custom MCP server**.
2. Name it MobSI, enter `https://mcp.mobsi.store` as the server URL and choose **OAuth**.
3. Accept the warning about custom servers and select **Create as a plugin**.
4. Install it, sign in to MobSI and allow access. In a chat, type `@` and choose MobSI.

</details>

You can see what each connected app spends, give it a monthly cap or disconnect it in [API keys](https://app.mobsi.store/api-keys).

### Use an API key

Create one at [app.mobsi.store/api-keys](https://app.mobsi.store/api-keys) and save it as an environment variable:

```bash
export MOBSI_API_KEY=mbs_...
```

<details>
<summary><b>Cursor / Grok Build</b></summary>

[Install in one click](https://cursor.com/en/install-mcp?name=mobsi&config=eyJ1cmwiOiJodHRwczovL21jcC5tb2JzaS5zdG9yZSIsImhlYWRlcnMiOnsieC1hcGkta2V5IjoiJHtlbnY6TU9CU0lfQVBJX0tFWX0ifX0%3D), or add this to `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "mobsi": {
      "url": "https://mcp.mobsi.store",
      "headers": { "x-api-key": "${env:MOBSI_API_KEY}" }
    }
  }
}
```

</details>

<details>
<summary><b>VS Code / GitHub Copilot</b></summary>

Add this to `~/.copilot/mcp-config.json`:

```json
{
  "mcpServers": {
    "mobsi": {
      "type": "http",
      "url": "https://mcp.mobsi.store",
      "headers": { "x-api-key": "${MOBSI_API_KEY}" }
    }
  }
}
```

</details>

<details>
<summary><b>Codex</b></summary>

Add this to `~/.codex/config.toml`:

```toml
[mcp_servers.mobsi]
url = "https://mcp.mobsi.store"
bearer_token_env_var = "MOBSI_API_KEY"
```

</details>

<details>
<summary><b>Gemini CLI, Devin Desktop, scripts and others</b></summary>

See [docs/clients.md](docs/clients.md).

</details>

### Check that it works

Ask your agent: *"Use MobSI to check my plan and balance."* That call is free. If it fails, see [If it doesn't connect](docs/clients.md#if-it-doesnt-connect).

## How it works

```mermaid
flowchart LR
  A["You ask a question"] --> B["Claude or another MCP client"]
  B -->|picks the tools| C["MobSI MCP server"]
  C --> D["Google Play and<br/>App Store data"]
  D --> C
  C -->|structured results| B
  B --> E["One answer"]
```

1. **You ask** in plain language, in any language your agent speaks.
2. **Your agent picks the tools**, such as `search_apps` to find an app and `get_app` to read it.
3. **The server returns structured data**, not a web page to scrape.
4. **Your agent writes the answer**, and you can keep asking.

## Hosted or local server

The hosted server is the right choice for most people. This repository also has a small local server, for clients that can't connect to a remote one and for when you want to limit what the agent can do:

```json
{
  "mcpServers": {
    "mobsi": {
      "command": "npx",
      "args": ["-y", "mobsi-mcp"],
      "env": { "MOBSI_API_KEY": "mbs_your_api_key" }
    }
  }
}
```

It needs Node.js 20 or later and passes each call to the hosted server. The first version isn't on npm yet: until then, clone this repository, run `npm ci && npm run build` and use `"command": "node"` with `"args": ["/path/to/app-intelligence-claude/dist/cli.js"]`.

| Option | Variable | What it does |
| --- | --- | --- |
| `--toolsets apps,sdks` | `MOBSI_TOOLSETS` | Loads only these groups: `apps`, `companies`, `sdks`, `radar`, `account`. Fewer tools leave more room in the agent's context. |
| `--free-only` | `MOBSI_FREE_ONLY=1` | Hides every tool that can spend credits. |
| `--check` | | Tests your key and prints your plan and balance. Free. |

## All the tools

Your agent chooses among them on its own. You only need this list to know what is possible.

<!-- tools:start (generated by npm run docs) -->

**Apps**

| Tool | What it does |
| --- | --- |
| [`search_apps`](docs/tools.md#search_apps) | Find apps by text, category, country, size, revenue, rating, SDKs, permissions, rankings and more |
| [`get_app`](docs/tools.md#get_app) | Everything about one app: listing, ratings, estimated users and revenue, SDKs, ad networks |
| [`get_app_audience`](docs/tools.md#get_app_audience) | Who uses an app: monthly users, country, gender, age and device |
| [`get_app_videos`](docs/tools.md#get_app_videos) | The YouTube videos that promote an app, by views |
| [`search_reviews`](docs/tools.md#search_reviews) | What users write in store reviews, by words, stars, date and language or country |
| [`request_sdk_analysis`](docs/tools.md#request_sdk_analysis) | Analyze the latest version of an app again, on demand |
| [`get_sdk_analysis_status`](docs/tools.md#get_sdk_analysis_status) | How that analysis is going |
| [`get_app_downloads`](docs/tools.md#get_app_downloads) | Installs (or App Store reviews) over time, by day and by month |
| [`list_keywords`](docs/tools.md#list_keywords) | Keywords tracked in a country, to search apps by their rank |

**Companies and contacts**

| Tool | What it does |
| --- | --- |
| [`search_companies`](docs/tools.md#search_companies) | Find app companies by name, country, size and number of apps |
| [`get_company`](docs/tools.md#get_company) | One company: its totals, its profile and what its apps add up to |
| [`get_developer_contact`](docs/tools.md#get_developer_contact) | The email, phones, website and address a developer publishes |
| [`search_publishers`](docs/tools.md#search_publishers) | Ad accounts, such as an AdMob publisher id, by id or by name |
| [`get_publisher`](docs/tools.md#get_publisher) | One ad account: how many apps use it and which companies make them |

**SDKs**

| Tool | What it does |
| --- | --- |
| [`get_sdk_adoption`](docs/tools.md#get_sdk_adoption) | Apps that added and removed an SDK, month by month |
| [`list_sdk_changes`](docs/tools.md#list_sdk_changes) | Which apps just added or dropped an SDK |
| [`compare_sdks`](docs/tools.md#compare_sdks) | Two to four SDKs side by side: apps, overlap and trend |
| [`list_sdks`](docs/tools.md#list_sdks) | SDKs by category, with how many apps use each one |
| [`get_sdk`](docs/tools.md#get_sdk) | One SDK: what it is and how many apps use it now |

**Radar: watch what changes**

| Tool | What it does |
| --- | --- |
| [`follow_in_radar`](docs/tools.md#follow_in_radar) | Follow an app, a company or an SDK |
| [`follow_search_in_radar`](docs/tools.md#follow_search_in_radar) | Follow a search: know when an app starts or stops matching it |
| [`list_radar_searches`](docs/tools.md#list_radar_searches) | The searches you follow |
| [`unfollow_in_radar`](docs/tools.md#unfollow_in_radar) | Stop following something |
| [`list_radar_follows`](docs/tools.md#list_radar_follows) | What you follow |
| [`get_radar_summary`](docs/tools.md#get_radar_summary) | How many changes there are, by kind |
| [`list_radar_changes`](docs/tools.md#list_radar_changes) | The changes themselves: before, after and when |

**Your account**

| Tool | What it does |
| --- | --- |
| [`list_charged_requests`](docs/tools.md#list_charged_requests) | Every charged call: when, by which key and how much |

**Helpers, always on**

| Tool | What it does |
| --- | --- |
| [`list_filter_options`](docs/tools.md#list_filter_options) | The filters each search accepts, with their values |
| [`search_sdks_catalog`](docs/tools.md#search_sdks_catalog) | SDK ids by name, to use in filters |
| [`get_usage`](docs/tools.md#get_usage) | Your plan, balance, spending caps and current prices |

<!-- tools:end -->

Some tools are paid: `get_usage` shows your plan, your balance and the current prices. Parameters and details are in [docs/tools.md](docs/tools.md).

## Build with it

The [`examples`](examples) folder has short scripts to start from:

- [`find-leads.mjs`](examples/find-leads.mjs): apps that use one SDK but not another (JavaScript).
- [`lost_customers.py`](examples/lost_customers.py): apps that dropped an SDK, as CSV (Python).
- [`ask_claude.py`](examples/ask_claude.py): a question answered by Claude with MobSI data (Claude API).

If you don't need an agent, the same data is in a [REST API](https://app.mobsi.store/docs), with an API key.

## About the data

- **Published by the stores:** installs, ratings and reviews.
- **Estimated:** monthly users, revenue and audience. Use them to compare apps, not as exact figures. Revenue counts ads only, not purchases or subscriptions.
- **Reviews:** opinions of users. Not all of them are available, so read the counts as minimums.
- **Removed apps:** the data shows that an app is no longer in the store, not who took it down or why.
- **Detected:** SDKs come from analyzing the app packages, so a date is when the change was detected, not when the app shipped it.
- **App Store downloads:** Apple doesn't publish them, so the history of an iOS app is its number of reviews.
- **Market share:** it is measured over the apps MobSI analyzed, not over every app that exists.
- **Contacts:** they are the ones developers publish in their store listing. When you write to them, follow the anti-spam and privacy laws that apply to them.

## FAQ

### What is App Intelligence for Claude?

It is an open source MCP server and a set of skills that let Claude and other AI agents look up data about mobile apps: SDKs, audience, downloads, rankings, companies and changes, on Google Play and the App Store.

### How do I find out which SDKs an app uses?

Connect the server and ask *"Which SDKs does this app use?"* with the app's name or store link. The answer comes from analyzing the app package. If you need the latest version checked, ask for a new analysis: it usually takes a few minutes.

### How do I analyze a competitor's app with Claude?

Name the apps and ask Claude to compare their SDKs, audience, ratings and growth. The [app-teardown](skills/app-teardown/SKILL.md) recipe does the whole job and ends with a comparison table.

### Can I see how many downloads an app has?

On Google Play, yes: the install counter over time, by day and by month. The App Store doesn't publish downloads, so for iOS apps you get the number of reviews over time.

### Can I use it for ASO and keyword research?

Yes, for part of it. You can compare store listings and ratings, see store chart rankings and follow the changes in your competitors' listings. Keyword ranks depend on the country and may still be empty: ask your agent to run `list_keywords`, which is free, to see what is covered.

### How do I find apps that use a certain SDK?

Ask for them with any other condition you need, such as *"Android games with over a million installs that use Unity Ads"*. You can also ask for the apps that don't use an SDK, or that recently removed it on Google Play.

### Can I search app reviews with Claude?

Yes. Ask for the complaints about one app, or for the apps whose users mention something, such as *"Which apps do users call a scam?"*. You can filter by words, stars and dates, and by language on Google Play or country on the App Store. Not every review is available, so the counts are minimums, and a review is an opinion, not proof.

### Can I monitor competitor apps automatically?

You can follow apps, companies, SDKs and searches with Radar, which records their changes. Ask *"What changed since last Monday?"* whenever you want the summary. Changes count from the moment you follow something.

### Does it work with ChatGPT, Cursor and other AI agents?

Yes. It works with any client that supports remote MCP servers, and there is a [local server](#hosted-or-local-server) for the ones that don't.

### Do I need an API key?

Not in Claude or ChatGPT, where you sign in with your MobSI account. Cursor, VS Code, Codex and scripts use a [MobSI API key](https://app.mobsi.store/api-keys).

### Is it free?

The code is open source under the MIT license. The data needs a MobSI account, which is [free to create](https://data.mobsi.store/sign-up) with no card: you use the MCP server free for 7 days, with 1,000 credits ($1) every day. After that it needs the API & MCP plan, $5 a month with 3,000 credits every day. Developer contacts are always paid from your balance, not from the daily credits. To load only the free ones in the local server, use `--free-only`.

### Is there an open source alternative to Similarweb or Sensor Tower for app research?

App Intelligence for Claude is an open source plugin that covers part of what they do for mobile apps: SDKs, estimated audience, installs, chart rankings, companies and changes. The data comes from MobSI, which has free and paid tools. It doesn't cover website traffic or revenue from purchases. See [how it compares](#an-alternative-to-similarweb-sensor-tower-and-appmagic).

### Is this an official Claude or Anthropic product?

No. It is an independent project that works with Claude, and Anthropic doesn't endorse it. Claude is a trademark of Anthropic.

## Security

Your key goes only to `mcp.mobsi.store`, over HTTPS. The local server has no telemetry, never prints the key and has one dependency, the official MCP SDK. Keep the key in an environment variable or in your client's secret storage, not in a repository. To report a vulnerability, see [SECURITY.md](SECURITY.md).

## Contributing

Ideas, bug reports and new recipes are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md).

## Support the project

If this project saves you an afternoon of research, [give it a star](https://github.com/nicomoscoloni/app-intelligence-claude) so other people can find it. You can also [open an issue](https://github.com/nicomoscoloni/app-intelligence-claude/issues) with a question it should answer.

## License

[MIT](LICENSE). It covers the code in this repository. The data and the hosted service follow the [MobSI terms](https://app.mobsi.store/terms) and [privacy policy](https://app.mobsi.store/privacy).
