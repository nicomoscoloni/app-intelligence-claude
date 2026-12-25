import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (path: string) => JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"));

describe("published metadata", () => {
  it("has the same version and name everywhere", () => {
    const pkg = read("package.json");
    const server = read("server.json");
    expect(server.version).toBe(pkg.version);
    expect(server.packages[0]).toMatchObject({ identifier: pkg.name, version: pkg.version });
    expect(read(".claude-plugin/plugin.json").version).toBe(pkg.version);
    expect(read("package-lock.json").version).toBe(pkg.version);
    // The MCP Registry checks this name in the npm package to know that both have the same owner.
    expect(server.name).toBe(pkg.mcpName);
    expect(readFileSync(new URL("../CHANGELOG.md", import.meta.url), "utf8")).toContain(`## ${pkg.version}`);
  });
});
