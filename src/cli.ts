#!/usr/bin/env node
import { serveStdio } from "@modelcontextprotocol/server/stdio";

import { check } from "./check.js";
import { ConfigError, HELP, readConfig } from "./config.js";
import { createBridge, createServer } from "./server.js";
import { VERSION } from "./version.js";

// stdout carries the protocol: everything meant for a person goes to stderr.
const log = (message: string) => process.stderr.write(`[mobsi-mcp] ${message}\n`);

try {
  const { command, config } = readConfig(process.argv.slice(2), process.env);
  if (command === "help") process.stdout.write(HELP);
  else if (command === "version") process.stdout.write(`${VERSION}\n`);
  else if (command === "check") {
    const { ok, text } = await check(config);
    (ok ? process.stdout : process.stderr).write(`${text}\n`);
    process.exitCode = ok ? 0 : 1;
  } else {
    if (process.stdin.isTTY)
      log("Waiting for an MCP client on stdin. Run with --help to see how to set it up.");
    const bridge = createBridge(config, log);
    serveStdio(() => createServer(bridge), { onerror: (error) => log(error.message) });
  }
} catch (error) {
  if (!(error instanceof ConfigError)) throw error;
  log(`${error.message} Run with --help to see the options.`);
  process.exitCode = 2;
}
