# Set up MobSI in your client

All of these connect to the hosted server, `https://mcp.mobsi.store`, over Streamable HTTP. You need a MobSI account: [create one for free](https://data.mobsi.store/sign-up), with no card. A new account uses the server free for 7 days, with 1,000 credits ($1) every day, shared with the web app. If you signed up with an email, confirm it after 24 hours to keep making paid calls. After the 7 days, it needs the [API & MCP plan](https://app.mobsi.store/billing), $5 a month with 3,000 credits every day.

There are two ways to connect:

- **Sign in with your MobSI account (OAuth).** Add the URL with no header, sign in when the client asks and allow access. Each connected app has its own monthly cap, and you can disconnect it in [API keys](https://app.mobsi.store/api-keys). An app you don't use for 30 days has to be allowed again.
- **An API key**, for scripts, servers and clients without OAuth. Create it at [app.mobsi.store/api-keys](https://app.mobsi.store/api-keys), set it as `MOBSI_API_KEY` before you start the client and send it in a header: `x-api-key: mbs_...` or `Authorization: Bearer mbs_...`.

- [Claude Code](#claude-code)
- [Claude (web, desktop and mobile)](#claude-web-desktop-and-mobile)
- [ChatGPT](#chatgpt)
- [Cursor / Grok Build](#cursor--grok-build)
- [VS Code / GitHub Copilot](#vs-code--github-copilot)
- [Codex](#codex)
- [Gemini CLI](#gemini-cli)
- [Devin Desktop (Windsurf)](#devin-desktop-windsurf)
- [Any other client](#any-other-client)
- [The local server](#the-local-server)
- [If it doesn't connect](#if-it-doesnt-connect)

## Claude Code

With your account:

```bash
claude mcp add --transport http --scope user mobsi https://mcp.mobsi.store
claude mcp login mobsi
```

With an API key:

```bash
claude mcp add --transport http --scope user mobsi https://mcp.mobsi.store --header "Authorization: Bearer $MOBSI_API_KEY"
```

`claude mcp list` should show it as connected. To share it with your team, put this in `.mcp.json` at the root of the project. Each person signs in with their own account:

```json
{
  "mcpServers": {
    "mobsi": {
      "type": "http",
      "url": "https://mcp.mobsi.store"
    }
  }
}
```

Or install the plugin, which brings the server and the [recipes](../README.md#recipes):

```
/plugin marketplace add nicomoscoloni/app-intelligence-claude
/plugin install mobsi@mobsi
```

[Official guide](https://code.claude.com/docs/en/mcp)

## Claude (web, desktop and mobile)

1. Open **Customize → Connectors → Add custom connector**.
2. Name it MobSI and enter `https://mcp.mobsi.store` as the URL.
3. If the form asks for the authentication, choose **Sign in now** and, as the OAuth client, Claude's published identity.
4. Select **Connect**, sign in to MobSI and allow access.
5. Turn on MobSI in the connectors menu of a chat.

On Team and Enterprise plans an Owner adds the connector in **Organization settings → Connectors**, and each member connects with their own MobSI account.

[Official guide](https://claude.com/docs/connectors/custom/add-unlisted)

## ChatGPT

In ChatGPT on the web:

1. Open **Plugins**, select **+** and then **Add custom MCP server**.
2. Name it MobSI, enter `https://mcp.mobsi.store` as the server URL and choose **OAuth**.
3. Accept the warning about custom servers and select **Create as a plugin**.
4. Install it, sign in to MobSI and allow access. In a chat, type `@` and choose MobSI.

If you don't see the option to add a server, your plan or your workspace admin may not allow custom servers.

[Official guide](https://developers.openai.com/api/docs/guides/developer-mode)

## Cursor / Grok Build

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

[Official guide](https://docs.grok.com/build/agents-window/mcp)

## VS Code / GitHub Copilot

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

[Official guide](https://code.visualstudio.com/docs/copilot/customization/mcp-servers)

## Codex

Add this to `~/.codex/config.toml` and restart Codex:

```toml
[mcp_servers.mobsi]
url = "https://mcp.mobsi.store"
bearer_token_env_var = "MOBSI_API_KEY"
```

`codex mcp list` should show it. [Official guide](https://learn.chatgpt.com/docs/extend/mcp)

## Gemini CLI

Add this to `~/.gemini/settings.json`:

```json
{
  "mcpServers": {
    "mobsi": {
      "httpUrl": "https://mcp.mobsi.store",
      "headers": { "x-api-key": "$MOBSI_API_KEY" }
    }
  }
}
```

Type `/mcp` to see the connection. [Official guide](https://github.com/google-gemini/gemini-cli/blob/main/docs/tools/mcp-server.md)

## Devin Desktop (Windsurf)

Add this to `~/.config/devin/mcp_config.json`:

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

Older Windsurf versions read `~/.codeium/windsurf/mcp_config.json` and call the field `serverUrl`. [Official guide](https://docs.devin.ai/desktop/cascade/mcp)

## Any other client

If the client supports OAuth, add only the URL and sign in when it asks. With a key, most clients that support remote servers understand this. The name of the URL field changes in some of them:

```json
{
  "mcpServers": {
    "mobsi": {
      "type": "http",
      "url": "https://mcp.mobsi.store",
      "headers": { "x-api-key": "mbs_your_api_key" }
    }
  }
}
```

## The local server

For clients that only run local servers, or to [limit the tools](../README.md#hosted-or-local). It needs Node.js 20 or later. The first version isn't on npm yet: until then, [run it from a clone](../README.md#hosted-or-local).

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

Add `"--toolsets", "apps,sdks"` or `"--free-only"` to `args` to load fewer tools.

## If it doesn't connect

If you use a key, test it from a terminal. It is free and never prints the key:

```bash
npx -y mobsi-mcp --check
```

| What you see | What to do |
| --- | --- |
| The API key is invalid, revoked or expired | Create a new one and update the variable. Restart the client so it reads it. |
| The tools appear, but paid ones are refused | If your account is more than 24 hours old, confirm your email: MobSI sent you a link. If your 7 free days are over, they need the API & MCP plan: [app.mobsi.store/billing](https://app.mobsi.store/billing). |
| Today's credits ran out | Wait until they renew at 00:00 UTC, or add balance in [app.mobsi.store/billing](https://app.mobsi.store/billing). |
| A call is refused because of a cap | You reached the monthly cap of the key, the connected app or the account. Change it in [app.mobsi.store/api-keys](https://app.mobsi.store/api-keys). |
| The client asks you to sign in, but you set a key | It isn't sending the key. Check that `MOBSI_API_KEY` is set where the client starts, not only in your terminal. |
| A client that was connected asks you to sign in again | You disconnected it, or it wasn't used for 30 days. Sign in and allow access again. |
