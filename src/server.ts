import { type CallToolResult, Server, type Tool } from "@modelcontextprotocol/server";

import { bundledCatalog, type Catalog, isPaid, selectTools } from "./catalog.js";
import { APP_URL, type Config } from "./config.js";
import { Upstream } from "./upstream.js";
import { VERSION } from "./version.js";

/** How long a client waits at startup for the live tools before it gets the bundled ones. */
const CATALOG_TIMEOUT_MS = 5_000;

export const NO_KEY_MESSAGE = `No MobSI API key is configured. If the user has no MobSI account, ask them to create a free one at ${APP_URL}/sign-up: it needs no card and includes 7 days of the MCP with $1 of credits every day. Then create a key at ${APP_URL}/api-keys, set it as MOBSI_API_KEY in the configuration of this MCP server and restart the client. After the free days, paid tools need the API & MCP plan (${APP_URL}/billing).`;

const failed = (text: string): CallToolResult => ({ isError: true, content: [{ type: "text", text }] });

export type Bridge = { upstream: Upstream | null; catalog: Promise<Catalog>; config: Config };

export function createBridge(config: Config, log: (message: string) => void = () => {}): Bridge {
  if (config.apiKey === null) {
    log("MOBSI_API_KEY is not set: tools are listed, but calls will fail.");
    return { upstream: null, catalog: Promise.resolve(bundledCatalog()), config };
  }
  const upstream = new Upstream({ url: config.url, apiKey: config.apiKey });
  const catalog = upstream.catalog(AbortSignal.timeout(CATALOG_TIMEOUT_MS)).catch((error: Error) => {
    log(`Using the bundled tool list, the live one could not be loaded: ${error.message}`);
    return bundledCatalog();
  });
  return { upstream, catalog, config };
}

function instructionsFor(catalog: Catalog, tools: Tool[], config: Config): string {
  const notes: string[] = [];
  if (config.apiKey === null) notes.push(NO_KEY_MESSAGE);
  if (tools.length < catalog.tools.length) {
    notes.push(
      `The user limited this server to these tools, ignore any other named below: ${tools.map((tool) => tool.name).join(", ")}.`,
    );
  }
  return [...notes, catalog.instructions].join("\n\n");
}

export async function createServer({ upstream, catalog: pending, config }: Bridge): Promise<Server> {
  const catalog = await pending;
  const tools = selectTools(catalog.tools, config);
  const byName = new Map(tools.map((tool) => [tool.name, tool]));

  const server = new Server(
    { name: "mobsi", title: "MobSI", version: VERSION, websiteUrl: "https://mobsi.store" },
    {
      capabilities: { tools: { listChanged: false } },
      instructions: instructionsFor(catalog, tools, config),
    },
  );
  server.setRequestHandler("tools/list", () => ({ tools }));
  server.setRequestHandler("tools/call", async ({ params }, ctx) => {
    const tool = byName.get(params.name);
    if (!tool) return failed(`Unknown tool: ${params.name}`);
    if (!upstream) return failed(NO_KEY_MESSAGE);
    try {
      const { content, structuredContent, isError, _meta } = await upstream.callTool(
        params.name,
        params.arguments ?? {},
        { paid: isPaid(tool), signal: ctx.mcpReq.signal },
      );
      // Older clients only accept an object as structured content, so a list goes inside one for them.
      return server.projectCallToolResult(
        {
          content,
          ...(structuredContent === undefined ? {} : { structuredContent }),
          ...(isError === undefined ? {} : { isError }),
          ...(_meta === undefined ? {} : { _meta }),
        },
        tool.outputSchema,
      );
    } catch (error) {
      return failed((error as Error).message);
    }
  });
  return server;
}
