import { describe, expect, it } from "vitest";

import { ALWAYS_ON, bundledCatalog, isPaid, selectTools, toolsetOf } from "../src/catalog.js";
import { TOOLSETS } from "../src/config.js";

const { tools, instructions } = bundledCatalog();
const names = (list: { name: string }[]) => list.map((tool) => tool.name);

describe("the bundled catalog", () => {
  it("gives every tool a toolset, or keeps it always on", () => {
    expect(names(tools).filter((name) => toolsetOf(name) === null && !ALWAYS_ON.has(name))).toEqual([]);
    expect(instructions).toContain("MobSI");
  });

  it("knows which tools can spend credits", () => {
    for (const tool of tools) {
      // The descriptions come from the server: a paid one says what it costs.
      expect(isPaid(tool), tool.name).toBe(/Costs [\d.]+ credits?/.test(tool.description ?? ""));
    }
  });
});

describe("selectTools", () => {
  it("keeps the shared free tools in every toolset", () => {
    for (const toolset of TOOLSETS) {
      const selected = names(selectTools(tools, { toolsets: [toolset], freeOnly: false }));
      for (const name of ALWAYS_ON) expect(selected).toContain(name);
      expect(selected.length).toBeLessThan(tools.length);
    }
    const all = names(selectTools(tools, { toolsets: [...TOOLSETS], freeOnly: false }));
    expect(all).toEqual(names(tools));
  });

  it("drops everything that can charge with freeOnly", () => {
    const free = selectTools(tools, { toolsets: null, freeOnly: true });
    expect(free.some(isPaid)).toBe(false);
    expect(names(free)).toContain("get_usage");
    expect(names(free)).not.toContain("search_apps");
  });
});
