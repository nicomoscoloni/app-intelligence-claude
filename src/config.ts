import { parseArgs } from "node:util";

export const DEFAULT_URL = "https://mcp.mobsi.store/";
export const APP_URL = "https://app.mobsi.store";

export const TOOLSETS = ["apps", "companies", "sdks", "radar", "account"] as const;
export type Toolset = (typeof TOOLSETS)[number];

export type Config = {
  /** The MobSI API key, or null when none is set: tools are listed but calls explain how to get one. */
  apiKey: string | null;
  url: URL;
  /** Only these groups of tools, or null for all of them. */
  toolsets: Toolset[] | null;
  /** Hide every tool that can spend credits. */
  freeOnly: boolean;
};

export type Command = "serve" | "check" | "help" | "version";

export class ConfigError extends Error {}

const LOOPBACK = new Set(["localhost", "127.0.0.1", "[::1]"]);

function parseUrl(value: string): URL {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new ConfigError(`"${value}" is not a valid URL.`);
  }
  // The API key travels in a header, so it is never sent in the clear to another machine.
  if (url.protocol !== "https:" && !(url.protocol === "http:" && LOOPBACK.has(url.hostname))) {
    throw new ConfigError("The server URL must use https.");
  }
  return url;
}

function parseToolsets(value: string | undefined): Toolset[] | null {
  const names = (value ?? "")
    .split(",")
    .map((name) => name.trim().toLowerCase())
    .filter(Boolean);
  if (names.length === 0 || names.includes("all")) return null;
  const unknown = names.filter((name) => !(TOOLSETS as readonly string[]).includes(name));
  if (unknown.length > 0) {
    throw new ConfigError(`Unknown toolset: ${unknown.join(", ")}. Use any of: ${TOOLSETS.join(", ")}.`);
  }
  return [...new Set(names)] as Toolset[];
}

const isTrue = (value: string | undefined) => /^(1|true|yes|on)$/i.test(value?.trim() ?? "");

export function readConfig(argv: string[], env: NodeJS.ProcessEnv): { command: Command; config: Config } {
  let parsed: ReturnType<typeof parse>;
  try {
    parsed = parse(argv);
  } catch (error) {
    throw new ConfigError((error as Error).message);
  }
  const { values, positionals } = parsed;
  if (positionals.length > 0) throw new ConfigError(`Unexpected argument: ${positionals[0]}`);

  // Some clients pass an unset variable through as its own reference, such as "${MOBSI_API_KEY}".
  const key = env.MOBSI_API_KEY?.trim() ?? "";
  const config: Config = {
    apiKey: key === "" || key.startsWith("$") ? null : key,
    url: parseUrl(env.MOBSI_MCP_URL?.trim() || DEFAULT_URL),
    toolsets: parseToolsets(values.toolsets ?? env.MOBSI_TOOLSETS),
    freeOnly: values["free-only"] ?? isTrue(env.MOBSI_FREE_ONLY),
  };
  const command = values.help ? "help" : values.version ? "version" : values.check ? "check" : "serve";
  return { command, config };
}

function parse(argv: string[]) {
  return parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      toolsets: { type: "string" },
      "free-only": { type: "boolean" },
      check: { type: "boolean" },
      help: { type: "boolean", short: "h" },
      version: { type: "boolean", short: "v" },
    },
  });
}

export const HELP = `MobSI MCP server: Google Play and App Store data for AI agents.

Usage: mobsi-mcp [options]

Runs over stdio, so an MCP client starts it for you. The API key is read from
MOBSI_API_KEY and never from the command line.

Options:
  --toolsets <list>  Only load these groups: ${TOOLSETS.join(", ")}
  --free-only        Hide every tool that can spend credits
  --check            Test the API key (free) and print the plan and balance
  -v, --version      Print the version
  -h, --help         Print this help

Environment:
  MOBSI_API_KEY      Your API key. Create one at ${APP_URL}/api-keys
  MOBSI_TOOLSETS     Same as --toolsets
  MOBSI_FREE_ONLY    Set to 1 for the same as --free-only

Docs: https://github.com/netsocks/mobsi-mcp
`;
