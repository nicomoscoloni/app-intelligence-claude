import { afterEach, describe, expect, it } from "vitest";

import { Upstream } from "../src/upstream.js";
import { fakeMobsi, json, ok, type Reply, toolError } from "./fake-mobsi.js";

let close = async () => {};
afterEach(() => close());

async function start(...replies: Reply[]) {
  let turn = 0;
  const fake = await fakeMobsi((request, response, id) => {
    const reply = replies[Math.min(turn++, replies.length - 1)] as Reply;
    reply(request, response, id);
  });
  close = fake.close;
  const upstream = new Upstream({ url: fake.url, apiKey: "mbs_test", retryDelaysMs: [1, 1] });
  const call = (args: Record<string, unknown> = {}, paid = true, signal = new AbortController().signal) =>
    upstream.callTool("get_app", args, { paid, signal });
  const keys = () => fake.calls.map((entry) => entry.params.arguments?.idempotencyKey);
  return { fake, upstream, call, keys };
}

const drop: Reply = (_request, response) => response.destroy();
const works: Reply = (_request, response, id) =>
  ok(response, id, { content: [], structuredContent: { title: "Alpha" } });

describe("Upstream", () => {
  it("sends one stateless request with the key and the protocol headers", async () => {
    const { fake, call } = await start(works);
    expect(await call({ store: "playstore" })).toMatchObject({ structuredContent: { title: "Alpha" } });
    expect(fake.calls).toHaveLength(1);
    expect(fake.calls[0]).toMatchObject({
      headers: {
        authorization: "Bearer mbs_test",
        "mcp-method": "tools/call",
        "mcp-name": "get_app",
        "mcp-protocol-version": "2026-07-28",
      },
      params: { name: "get_app", arguments: { store: "playstore" } },
    });
  });

  it("reads an answer that comes as an event stream", async () => {
    const { call } = await start((_request, response, id) => {
      response.writeHead(200, { "content-type": "text/event-stream" });
      response.end(
        `: ping\n\nevent: message\ndata: ${JSON.stringify({ jsonrpc: "2.0", id, result: { content: [], structuredContent: { a: 1 } } })}\n\n`,
      );
    });
    expect(await call()).toMatchObject({ structuredContent: { a: 1 } });
  });

  it("retries a dropped paid call with the same idempotency key", async () => {
    const { call, keys } = await start(drop, (_request, response) => json(response, 503, {}), works);
    expect(await call()).toMatchObject({ structuredContent: { title: "Alpha" } });
    expect(keys()).toHaveLength(3);
    expect(keys()[0]).toMatch(/^[0-9a-f-]{36}$/);
    expect(new Set(keys()).size).toBe(1);
  });

  it("keeps the key the agent chose, and adds none to a free call", async () => {
    const { call, keys } = await start(works);
    await call({ idempotencyKey: "mine" });
    await call({}, false);
    expect(keys()).toEqual(["mine", undefined]);
  });

  it("waits for the first try when it is still running", async () => {
    const { call, keys } = await start(
      drop,
      (_request, response, id) => ok(response, id, toolError("idempotency_key_in_progress")),
      works,
    );
    expect(await call()).toMatchObject({ structuredContent: { title: "Alpha" } });
    expect(new Set(keys()).size).toBe(1);
  });

  it("calls again without a key when the account cannot hold more", async () => {
    const { call, keys } = await start(
      (_request, response, id) => ok(response, id, toolError("idempotency_quota_exceeded")),
      works,
    );
    expect(await call()).toMatchObject({ structuredContent: { title: "Alpha" } });
    expect(keys()).toEqual([expect.any(String), undefined]);
  });

  it("gives up with the key to try again, without saying the call failed", async () => {
    const { call, keys } = await start(drop);
    const error = await call().then(
      () => null,
      (reason: Error) => reason,
    );
    expect(keys()).toHaveLength(3);
    expect(error?.message).toContain("may have run");
    expect(error?.message).toContain(`idempotencyKey "${keys()[0]}"`);
  });

  it("does not retry an error MobSI answered", async () => {
    const { call, fake } = await start(
      (_request, response, id) =>
        json(response, 401, {
          jsonrpc: "2.0",
          id,
          error: { code: -32001, message: "The API key is invalid.", data: { code: "invalid_api_key" } },
        }),
      works,
    );
    await expect(call()).rejects.toMatchObject({
      message: "The API key is invalid.",
      code: "invalid_api_key",
    });
    expect(fake.calls).toHaveLength(1);
  });

  it("returns a refused payment as the tool result it is", async () => {
    const { call, fake } = await start((_request, response, id) =>
      ok(response, id, toolError("insufficient_credits", "Add credits.")),
    );
    expect(await call()).toMatchObject({ isError: true, content: [{ text: "Add credits." }, {}] });
    expect(fake.calls).toHaveLength(1);
  });

  it("never follows a redirect with the key", async () => {
    const { call, fake } = await start((_request, response) => {
      response.writeHead(307, { location: "https://example.com/" });
      response.end();
    });
    await expect(call({}, false)).rejects.toThrow(/Could not reach/);
    expect(fake.calls.every((entry) => entry.headers.host === fake.url.host)).toBe(true);
  });

  it("stops when the client cancels", async () => {
    const controller = new AbortController();
    const { call, fake } = await start(() => controller.abort());
    await expect(call({}, true, controller.signal)).rejects.toThrow();
    expect(fake.calls).toHaveLength(1);
  });
});
