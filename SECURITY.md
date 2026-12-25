# Security

## Report a vulnerability

Please don't open a public issue. Use **Security → Report a vulnerability** in this repository, and include the steps to reproduce it. That covers the code here and the hosted server at `mcp.mobsi.store`.

Test only with your own account and API keys, and don't access other people's data.

## If your API key leaks

Revoke it at [app.mobsi.store/api-keys](https://app.mobsi.store/api-keys). It stops working right away. In the same place you can disconnect an app that signs in with your account.

## What the local server does

- Sends the key only to `mcp.mobsi.store` (or to the `MOBSI_MCP_URL` you set), always over HTTPS. Plain HTTP is accepted only for this same machine.
- Reads the key from `MOBSI_API_KEY`, never from the command line, and never prints it.
- Doesn't follow redirects, write files or collect telemetry.

## Supported versions

Only the latest version gets fixes.
