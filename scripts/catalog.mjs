// Refreshes catalog/tools.json from the live server: MOBSI_API_KEY=... npm run catalog
import { writeFileSync } from "node:fs";

import { readConfig } from "../dist/config.js";
import { Upstream } from "../dist/upstream.js";

const { config } = readConfig([], process.env);
if (!config.apiKey) throw new Error("Set MOBSI_API_KEY to refresh the catalog (it only makes free calls).");
const catalog = await new Upstream({ url: config.url, apiKey: config.apiKey }).catalog(
  AbortSignal.timeout(30_000),
);
writeFileSync(new URL("../catalog/tools.json", import.meta.url), `${JSON.stringify(catalog, null, 1)}\n`);
console.log(`${catalog.tools.length} tools`);
