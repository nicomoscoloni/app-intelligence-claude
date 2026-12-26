<p align="center">
  <img src="assets/logo.svg" width="72" alt="App Spy for Claude">
</p>

<h1 align="center">App Spy for Claude</h1>

**App Spy for Claude is a mobile app intelligence MCP server for Claude Code, claude.ai, Cursor and other MCP clients.** Use it for competitor analysis, SDK detection, ASO and app market research: ask which SDKs any Android or iOS app uses, who its users are, how many downloads it gets and how it ranks on Google Play and the App Store.

<p align="center">
  <a href="https://app.mobsi.store/api-keys">Get an API key</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#tools">Tools</a> ·
  <a href="docs/clients.md">All clients</a> ·
  <a href="#recipes">Recipes</a> ·
  <a href="#faq">FAQ</a> ·
  <a href="examples">Examples</a>
</p>

---

The data comes from [MobSI](https://app.mobsi.store), so you need a MobSI account: Claude and ChatGPT sign in with it, and other clients use an API key. This is not an official Anthropic product, and Anthropic doesn't endorse it. Claude is a trademark of Anthropic.

Ask things like:

- *"Find finance apps in Brazil with over a million installs that show ads but don't use AppLovin. Who should I write to?"*
- *"Which apps stopped using our competitor's SDK this month?"*
- *"Compare these three apps: downloads, audience by country, ad networks and who is behind them."*
- *"Follow our five competitors. What did they change since last Monday?"*

Your agent picks the tools it needs for each question.

## Quick start

There is nothing to install: the server is hosted at `https://mcp.mobsi.store`. Clients that support OAuth sign in with your MobSI account, and you can create it on the way. The others use an API key.

### Sign in with your account

<details open>
<summary><b>Claude Code</b></summary>

```bash
claude mcp add --transport http --scope user mobsi https://mcp.mobsi.store
claude mcp login mobsi
```

Or install the [plugin](#recipes), which also brings the recipes.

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

### Try it

Ask your agent: *"Use MobSI to check my plan and balance."* That call is free.

## Hosted or local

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

It needs Node.js 20 or later and passes each call to the hosted server. The first version isn't on npm yet: until then, clone this repository, run `npm ci && npm run build` and use `"command": "node"` with `"args": ["/path/to/app-spy-for-claude/dist/cli.js"]`.

| Option | Variable | What it does |
| --- | --- | --- |
| `--toolsets apps,sdks` | `MOBSI_TOOLSETS` | Loads only these groups: `apps`, `companies`, `sdks`, `radar`, `account`. Fewer tools leave more room in the agent's context. |
| `--free-only` | `MOBSI_FREE_ONLY=1` | Hides every tool that can spend credits. |
| `--check` | | Tests your key and prints your plan and balance. Free. |

## Tools

<!-- tools:start (generated by npm run docs) -->

**Apps**

| Tool | What it does |
| --- | --- |
| [`search_apps`](docs/tools.md#search_apps) | Find apps by text, category, country, size, revenue, rating, SDKs, permissions, rankings and more |
| [`get_app`](docs/tools.md#get_app) | Everything about one app: listing, ratings, estimated users and revenue, SDKs, ad networks |
| [`get_app_audience`](docs/tools.md#get_app_audience) | Who uses an app: country, gender, age and device, with ad impressions and CPM |
| [`get_app_videos`](docs/tools.md#get_app_videos) | The YouTube videos that promote an app, by views |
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

## Recipes

Skills that teach an agent to do a whole job with these tools without wasting credits:

| Skill | What it does |
| --- | --- |
| [find-app-leads](skills/find-app-leads/SKILL.md) | Turns your ideal customer into a list of apps with a reason to contact each one |
| [app-teardown](skills/app-teardown/SKILL.md) | Analyzes an app next to its competitors |
| [sdk-market](skills/sdk-market/SKILL.md) | Measures who is winning and losing apps among SDKs |
| [app-watch](skills/app-watch/SKILL.md) | Follows apps, companies or searches and sums up what changed |

In Claude Code, install them together with the server:

```
/plugin marketplace add nicomoscoloni/app-spy-for-claude
/plugin install mobsi@mobsi
```

Then enter `/mcp`, choose mobsi and sign in with your MobSI account.

In other agents that support skills, copy the folders you want from [`skills`](skills).

## Build with it

The [`examples`](examples) folder has short scripts to start from:

- [`find-leads.mjs`](examples/find-leads.mjs): apps that use one SDK but not another (JavaScript).
- [`lost_customers.py`](examples/lost_customers.py): apps that dropped an SDK, as CSV (Python).
- [`ask_claude.py`](examples/ask_claude.py): a question answered by Claude with MobSI data (Claude API).

If you don't need an agent, the same data is in a [REST API](https://app.mobsi.store/docs), with an API key.

## About the data

- Installs, ratings and reviews are what the stores publish. Monthly users, ad revenue and audience are **estimates**.
- SDKs come from analyzing the app packages, so dates are when a change was detected.
- The App Store doesn't publish downloads. Its history is the number of reviews.
- Contacts are the ones developers publish in their store listing. When you write to them, follow the anti-spam and privacy laws that apply to them.

## FAQ

### How do I see which SDKs an app uses?

Connect the server and ask Claude *"Which SDKs does this app use?"* with the app's name or store link. `get_app` returns the SDKs found by analyzing the app package. If you need the latest version checked again, `request_sdk_analysis` does it on demand.

### How do I analyze a competitor's app with Claude?

Name the apps and ask for a comparison of their SDKs, audience, ratings and downloads. The [app-teardown](skills/app-teardown/SKILL.md) recipe does the whole job, and Radar tells you what changed later.

### Can I see how many downloads an app has?

On Google Play, yes: installs over time, by day and by month. The App Store doesn't publish downloads, so for iOS apps you get the number of reviews over time instead.

### Can I use it for ASO and keyword research?

Yes. `list_keywords` shows the keywords tracked in a country, and `search_apps` finds apps by their rank.

### Does it work with Cursor, ChatGPT and other MCP clients?

Yes. It works with any client that supports remote MCP servers, and there is a local server for the ones that don't. See [all clients](docs/clients.md).

### Do I need an API key?

Not in Claude or ChatGPT, where you sign in with your MobSI account. Cursor, VS Code, Codex and scripts use a [MobSI API key](https://app.mobsi.store/api-keys).

### Is it free?

The code is open source under the MIT license, and some tools are free with an account. The others need a paid MobSI plan. To load only the free ones in the local server, use `--free-only`.

### Is this an official Claude or Anthropic product?

No. It is an independent MCP server that works with Claude.

## Security

Your key goes only to `mcp.mobsi.store`, over HTTPS. The local server has no telemetry, never prints the key and has one dependency, the official MCP SDK. Keep the key in an environment variable or in your client's secret storage, not in a repository. To report a vulnerability, see [SECURITY.md](SECURITY.md).

## Contributing

Ideas, bug reports and new recipes are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE). It covers the code in this repository. The data and the hosted service follow the [MobSI terms](https://app.mobsi.store/terms) and [privacy policy](https://app.mobsi.store/privacy).
