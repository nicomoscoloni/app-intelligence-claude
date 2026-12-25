// Apps on Google Play that use one SDK but not another: a ready-made list for a sales team.
//
//   npm install @modelcontextprotocol/client
//   MOBSI_API_KEY=mbs_... node find-leads.mjs "Google AdMob" "Unity Ads" 1000000
//
// Reads one page of 30 apps ($0.03 at most). It never unlocks a contact.
import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";

const [uses, lacks, minInstalls = "100000"] = process.argv.slice(2);
if (!uses || !lacks || !process.env.MOBSI_API_KEY) {
  console.error('Usage: MOBSI_API_KEY=mbs_... node find-leads.mjs "<uses SDK>" "<lacks SDK>" [min installs]');
  process.exit(1);
}

const client = new Client({ name: "mobsi-find-leads", version: "1.0.0" });
const transport = new StreamableHTTPClientTransport(
  new URL(process.env.MOBSI_MCP_URL ?? "https://mcp.mobsi.store/"),
  { requestInit: { headers: { "x-api-key": process.env.MOBSI_API_KEY } } },
);

/** Calls a tool and returns its data. A refused call, such as one without credits, comes back as an error. */
async function call(name, args) {
  const result = await client.callTool({ name, arguments: args });
  if (result.isError) throw new Error(result.content[0]?.text ?? `${name} failed`);
  return result.structuredContent;
}

/** The free catalog lists the most used SDKs first, so the first match is almost always the one you mean. */
async function sdkByName(q) {
  const found = await call("search_sdks_catalog", { store: "playstore", q });
  // Older versions of the protocol send a list inside an object.
  const [sdk] = Array.isArray(found) ? found : found.result;
  if (!sdk) throw new Error(`No SDK matches "${q}".`);
  return sdk;
}

try {
  await client.connect(transport);
  const [has, misses] = await Promise.all([sdkByName(uses), sdkByName(lacks)]);
  const page = await call("search_apps", {
    store: "playstore",
    sort: "installs_desc",
    query: {
      v: 1,
      filters: [
        { op: "sdk", include: { match: "any", ids: [has.id] }, exclude: { ids: [misses.id] } },
        { op: "installs", min: Number(minInstalls) },
        { op: "hasEmail", value: true },
      ],
    },
  });

  console.log(`Apps with ${has.name} and without ${misses.name}: ${page.total}`);
  const rows = page.items.map((app) => ({
    app: app.title,
    company: app.developer.name,
    country: app.developer.country,
    installs: app.installs,
    "monthly users (est.)": app.audience.mau,
    contact: app.contactPreview.email,
  }));
  if (rows.length > 0) console.table(rows);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await client.close();
}
