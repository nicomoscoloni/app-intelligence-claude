import { spawn } from "node:child_process";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it } from "vitest";

import { fakeMobsi, ok, TOOLS } from "./fake-mobsi.js";

// The built command, started the way an MCP client starts it.
const CLI = fileURLToPath(new URL("../dist/cli.js", import.meta.url));

type Message = { id?: number; result?: Record<string, never>; error?: unknown };
const cleanups: (() => unknown)[] = [];
afterEach(async () => {
  for (const cleanup of cleanups.splice(0)) await cleanup();
});

function launch(env: Record<string, string> = {}, args: string[] = []) {
  const child = spawn(process.execPath, [CLI, ...args], { env: { PATH: process.env.PATH ?? "", ...env } });
  cleanups.push(() => child.kill());
  let stderr = "";
  child.stderr.on("data", (chunk) => {
    stderr += chunk;
  });
  const waiting = new Map<number, (message: Message) => void>();
  createInterface({ input: child.stdout }).on("line", (line) => {
    const message = JSON.parse(line) as Message;
    waiting.get(message.id ?? -1)?.(message);
  });
  let nextId = 0;
  const send = (method: string, params: object = {}) => {
    const id = ++nextId;
    const answer = new Promise<Message>((resolve) => waiting.set(id, resolve));
    child.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", id, method, params })}\n`);
    return answer;
  };
  const exit = new Promise<number | null>((resolve) => child.on("exit", resolve));
  return { child, send, exit, stderr: () => stderr };
}

const hello = {
  protocolVersion: "2025-06-18",
  capabilities: {},
  clientInfo: { name: "test", version: "1.0.0" },
};
const modern = {
  _meta: {
    "io.modelcontextprotocol/protocolVersion": "2026-07-28",
    "io.modelcontextprotocol/clientInfo": hello.clientInfo,
    "io.modelcontextprotocol/clientCapabilities": {},
  },
};
const text = ({ result }: Message) =>
  (result?.content as unknown as { text: string }[] | undefined)?.[0]?.text;
const toolNames = ({ result }: Message) =>
  ((result?.tools ?? []) as unknown as { name: string }[]).map((tool) => tool.name);

describe("mobsi-mcp", () => {
  it("lists every tool without a key, and explains how to get one when a tool is called", async () => {
    const { send, stderr } = launch();
    const { result } = await send("initialize", hello);
    expect(result).toMatchObject({ protocolVersion: "2025-06-18", serverInfo: { name: "mobsi" } });
    expect(result?.instructions).toContain("No MobSI API key is configured");
    const list = await send("tools/list");
    expect(toolNames(list).length).toBeGreaterThan(20);
    const call = await send("tools/call", { name: "get_usage", arguments: {} });
    expect(call.result).toMatchObject({ isError: true });
    expect(text(call)).toContain("https://app.mobsi.store/sign-up");
    expect(text(call)).toContain("https://app.mobsi.store/api-keys");
    expect(stderr()).toContain("MOBSI_API_KEY is not set");
  });

  it("serves the live tools and passes calls through, in both protocol eras", async () => {
    const fake = await fakeMobsi((request, response, id) =>
      ok(response, id, {
        resultType: "complete",
        content: [{ type: "text", text: "{}" }],
        structuredContent: { echo: request.params.arguments?.store ?? null },
      }),
    );
    cleanups.push(fake.close);
    const env = { MOBSI_API_KEY: "mbs_test", MOBSI_MCP_URL: fake.url.href };
    const args = { name: "get_app", arguments: { store: "appstore" } };

    const old = launch(env);
    const { result } = await old.send("initialize", hello);
    expect(result?.instructions).toBe("Live instructions");
    expect(toolNames(await old.send("tools/list"))).toEqual(TOOLS.map((tool) => tool.name));
    const oldCall = await old.send("tools/call", args);
    expect(oldCall.result).toMatchObject({ structuredContent: { echo: "appstore" } });
    expect(oldCall.result).not.toHaveProperty("resultType");

    const current = launch(env);
    expect((await current.send("server/discover", modern)).result).toMatchObject({
      instructions: "Live instructions",
    });
    expect((await current.send("tools/list", modern)).result).toMatchObject({ tools: TOOLS });
    expect((await current.send("tools/call", { ...args, ...modern })).result).toMatchObject({
      structuredContent: { echo: "appstore" },
    });
  });

  it("sends a list as each protocol era expects it", async () => {
    const fake = await fakeMobsi((_request, response, id) =>
      ok(response, id, {
        resultType: "complete",
        content: [{ type: "text", text: "[]" }],
        structuredContent: [{ id: "a" }],
      }),
    );
    cleanups.push(fake.close);
    const env = { MOBSI_API_KEY: "mbs_test", MOBSI_MCP_URL: fake.url.href };
    const args = { name: "list_keywords", arguments: {} };

    // Before 2026-07-28 structured content has to be an object.
    const old = launch(env);
    await old.send("initialize", hello);
    expect((await old.send("tools/call", args)).result).toMatchObject({
      structuredContent: { result: [{ id: "a" }] },
    });

    const current = launch(env);
    expect((await current.send("tools/call", { ...args, ...modern })).result).toMatchObject({
      structuredContent: [{ id: "a" }],
    });
  });

  it("hides what the user left out, and refuses to run it", async () => {
    const fake = await fakeMobsi((_request, response, id) => ok(response, id, { content: [] }));
    cleanups.push(fake.close);
    const { send } = launch({ MOBSI_API_KEY: "mbs_test", MOBSI_MCP_URL: fake.url.href }, ["--free-only"]);
    const { result } = await send("initialize", hello);
    expect(result?.instructions).toContain("limited this server to these tools");
    expect(toolNames(await send("tools/list"))).toEqual(["get_usage", "list_keywords", "brand_new_tool"]);
    expect(text(await send("tools/call", { name: "get_app", arguments: {} }))).toContain("Unknown tool");
    expect(fake.calls).toHaveLength(0);
  });

  it("falls back to the bundled tools when the server cannot be reached", async () => {
    const { send, stderr } = launch({ MOBSI_API_KEY: "mbs_secret", MOBSI_MCP_URL: "http://127.0.0.1:9/" });
    await send("initialize", hello);
    const list = await send("tools/list");
    expect(toolNames(list).length).toBeGreaterThan(20);
    expect(stderr()).toContain("Using the bundled tool list");
    expect(stderr()).not.toContain("mbs_secret");
  });

  it("exits when the client closes the connection", async () => {
    const { child, send, exit } = launch();
    await send("initialize", hello);
    child.stdin.end();
    expect(await exit).toBe(0);
  });

  it("exits with a readable error on a bad option", async () => {
    const { exit, stderr } = launch({}, ["--toolsets", "games"]);
    expect(await exit).toBe(2);
    expect(stderr()).toContain("Unknown toolset: games");
  });
});
