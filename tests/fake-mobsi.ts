import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";

export type Received = {
  method: string;
  headers: IncomingMessage["headers"];
  params: { name?: string; arguments?: Record<string, unknown> };
};
export type Reply = (request: Received, response: ServerResponse, id: number) => void;

export const TOOLS = [
  {
    name: "get_app",
    title: "Get app details",
    description: "Live description",
    inputSchema: { type: "object", properties: { store: {}, idempotencyKey: { type: "string" } } },
  },
  {
    name: "get_usage",
    title: "Get usage",
    description: "Free",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "list_keywords",
    title: "List keywords",
    description: "Free, and answers with a list",
    inputSchema: { type: "object", properties: {} },
    outputSchema: { type: "array", items: { type: "object" } },
  },
  {
    name: "brand_new_tool",
    title: "New",
    description: "Newer than this version",
    inputSchema: { type: "object", properties: {} },
  },
];

export const json = (response: ServerResponse, status: number, body: unknown) => {
  response.writeHead(status, { "content-type": "application/json" });
  response.end(JSON.stringify(body));
};

export const ok = (response: ServerResponse, id: number, result: unknown) =>
  json(response, 200, { jsonrpc: "2.0", id, result });

export const toolError = (code: string, message = code) => ({
  isError: true,
  content: [
    { type: "text", text: message },
    { type: "text", text: JSON.stringify({ error: { code, message } }) },
  ],
});

/** Stands in for the hosted server. `onCall` answers `tools/call`; the list and discovery always work. */
export async function fakeMobsi(onCall: Reply) {
  const calls: Received[] = [];
  const server = createServer(async (request, response) => {
    const chunks: Buffer[] = [];
    for await (const chunk of request) chunks.push(chunk as Buffer);
    const { id, method, params } = JSON.parse(Buffer.concat(chunks).toString());
    const received = { method, headers: request.headers, params };
    if (method === "server/discover") return ok(response, id, { instructions: "Live instructions" });
    if (method === "tools/list") return ok(response, id, { tools: TOOLS });
    calls.push(received);
    onCall(received, response, id);
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  return {
    url: new URL(`http://127.0.0.1:${(server.address() as AddressInfo).port}/`),
    calls,
    close: () =>
      new Promise<void>((resolve) => {
        server.close(() => resolve());
        server.closeAllConnections();
      }),
  };
}
