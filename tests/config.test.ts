import { describe, expect, it } from "vitest";

import { DEFAULT_URL, readConfig } from "../src/config.js";

const config = (argv: string[], env: NodeJS.ProcessEnv = {}) => readConfig(argv, env).config;

describe("readConfig", () => {
  it("uses the hosted server and every tool by default", () => {
    const { command, config } = readConfig([], { MOBSI_API_KEY: " mbs_abc " });
    expect(command).toBe("serve");
    expect(config).toMatchObject({ apiKey: "mbs_abc", toolsets: null, freeOnly: false });
    expect(config.url.href).toBe(DEFAULT_URL);
  });

  it("treats an empty or unexpanded variable as no key", () => {
    for (const MOBSI_API_KEY of [undefined, "", "  ", `\${MOBSI_API_KEY}`, "$MOBSI_API_KEY"]) {
      expect(config([], MOBSI_API_KEY === undefined ? {} : { MOBSI_API_KEY }).apiKey).toBeNull();
    }
  });

  it("only sends the key over https, or to this machine", () => {
    expect(() => config([], { MOBSI_MCP_URL: "http://example.com" })).toThrow(/https/);
    expect(() => config([], { MOBSI_MCP_URL: "nope" })).toThrow(/valid URL/);
    expect(config([], { MOBSI_MCP_URL: "http://localhost:8787/__mcp" }).url.port).toBe("8787");
  });

  it("reads the toolsets from the flag first, then from the environment", () => {
    expect(config(["--toolsets", "apps, sdks,apps"], { MOBSI_TOOLSETS: "radar" }).toolsets).toEqual([
      "apps",
      "sdks",
    ]);
    expect(config([], { MOBSI_TOOLSETS: "radar" }).toolsets).toEqual(["radar"]);
    expect(config(["--toolsets", "all"]).toolsets).toBeNull();
    expect(() => config(["--toolsets", "games"])).toThrow(/Unknown toolset: games/);
  });

  it("reads --free-only and rejects anything it does not know", () => {
    expect(config(["--free-only"]).freeOnly).toBe(true);
    expect(config([], { MOBSI_FREE_ONLY: "1" }).freeOnly).toBe(true);
    expect(() => config(["--api-key", "mbs_abc"])).toThrow();
    expect(() => config(["mbs_abc"])).toThrow(/Unexpected argument/);
  });
});
