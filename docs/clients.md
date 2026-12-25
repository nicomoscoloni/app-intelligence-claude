# Set up MobSI in your client

All of these connect to the hosted server, `https://mcp.mobsi.store`, over Streamable HTTP. Create a key at [app.mobsi.store/api-keys](https://app.mobsi.store/api-keys) and set it as `MOBSI_API_KEY` before you start the client.

The key goes in a header: `x-api-key: mbs_...` or `Authorization: Bearer mbs_...`. Clients that only sign in with OAuth, such as ChatGPT's custom connectors, aren't supported yet.

- [Claude Code](#claude-code)
- [Claude (web, desktop and mobile)](#claude-web-desktop-and-mobile)
- [Cursor / Grok Build](#cursor--grok-build)
- [VS Code / GitHub Copilot](#vs-code--github-copilot)
- [Codex](#codex)
- [Gemini CLI](#gemini-cli)
- [Devin Desktop (Windsurf)](#devin-desktop-windsurf)
- [Any other client](#any-other-client)
- [The local server](#the-local-server)
- [If it doesn't connect](#if-it-doesnt-connect)

## Claude Code

```bash
claude mcp add --transport http --scope user mobsi https://mcp.mobsi.store --header "Authorization: Bearer $MOBSI_API_KEY"
```

`claude mcp list` should show it as connected. To share it with your team, put this in `.mcp.json` at the root of the project. Each person sets their own `MOBSI_API_KEY`:

```json
{
  "mcpServers": {
    "mobsi": {
      "type": "http",
      "url": "https://mcp.mobsi.store",
      "headers": { "Authorization": "Bearer ${MOBSI_API_KEY}" }
    }
  }
}
```

Or install the plugin, which brings the server and the [recipes](../README.md#recipes):

```
/plugin marketplace add netsocks/mobsi-mcp
/plugin install mobsi@mobsi
```

[Official guide](https://code.claude.com/docs/en/mcp)

## Claude (web, desktop and mobile)

1. Open **Customize → Connectors → Add custom connector**.
2. Name it MobSI and enter `https://mcp.mobsi.store` as the URL.
3. Choose **API key** as the sign-in, sent as `Authorization: Bearer`, and paste your key.
4. Turn on MobSI in the tools menu of a chat.

On Team and Enterprise plans an Owner adds the connector and everyone in the organization uses that key, so give it a monthly cap.

[Official guide](https://claude.com/docs/connectors/custom/add-unlisted)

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

Most clients that support remote servers understand this. The name of the URL field changes in some of them:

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

For clients that only run local servers, or to [limit the tools](../README.md#hosted-or-local). It needs Node.js 20 or later:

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

Test the key from a terminal. It is free and never prints the key:

```bash
npx -y mobsi-mcp --check
```

| What you see | What to do |
| --- | --- |
| The API key is invalid, revoked or expired | Create a new one and update the variable. Restart the client so it reads it. |
| The tools appear, but paid ones are refused | They need the API & MCP plan: [app.mobsi.store/billing](https://app.mobsi.store/billing). |
| A call is refused because of a cap | You reached the monthly cap of the key or the account. Change it in [app.mobsi.store/api-keys](https://app.mobsi.store/api-keys). |
| The client asks you to sign in with OAuth | It isn't sending the key. Check that `MOBSI_API_KEY` is set where the client starts, not only in your terminal. |
