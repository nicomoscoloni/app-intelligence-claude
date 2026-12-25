import { randomUUID } from "node:crypto";
import { setTimeout as sleep } from "node:timers/promises";

import type { CallToolResult, Tool } from "@modelcontextprotocol/server";

import type { Catalog } from "./catalog.js";
import { APP_URL } from "./config.js";
import { VERSION } from "./version.js";

const PROTOCOL_VERSION = "2026-07-28";
const REQUEST_TIMEOUT_MS = 60_000;
const RETRY_DELAYS_MS = [500, 2_000, 5_000];
const RETRY_STATUS = new Set([502, 503, 504]);

type JsonRpcError = { code: number; message: string; data?: { code?: string; retryAfterSeconds?: number } };
type JsonRpcMessage = { id?: unknown; result?: Record<string, unknown>; error?: JsonRpcError };

/** The server answered with an error instead of a result. */
export class UpstreamError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code: string | null = null,
  ) {
    super(message);
  }
}

/** No usable answer: the request may or may not have run. */
class NoAnswerError extends Error {}

export type UpstreamOptions = { url: URL; apiKey: string; fetch?: typeof fetch; retryDelaysMs?: number[] };

/**
 * A small client for the hosted MobSI MCP server. The server is stateless (protocol 2026-07-28), so every call
 * is one POST with no handshake.
 */
export class Upstream {
  readonly #url: URL;
  readonly #apiKey: string;
  readonly #fetch: typeof fetch;
  readonly #delays: number[];
  #nextId = 0;

  constructor({ url, apiKey, fetch: fetchImpl = fetch, retryDelaysMs = RETRY_DELAYS_MS }: UpstreamOptions) {
    this.#url = url;
    this.#apiKey = apiKey;
    this.#fetch = fetchImpl;
    this.#delays = retryDelaysMs;
  }

  /** The live tools and instructions, with today's prices. */
  async catalog(signal: AbortSignal): Promise<Catalog> {
    const [discover, list] = await Promise.all([
      this.#send("server/discover", {}, signal),
      this.#send("tools/list", {}, signal),
    ]);
    return { instructions: String(discover.instructions ?? ""), tools: list.tools as Tool[] };
  }

  /**
   * Runs a tool. A paid call always carries an idempotency key, so when the connection drops it is retried and
   * charged at most once.
   */
  async callTool(
    name: string,
    args: Record<string, unknown>,
    { paid, signal }: { paid: boolean; signal: AbortSignal },
  ): Promise<CallToolResult> {
    let ownKey = paid && args.idempotencyKey == null;
    let input = ownKey ? { ...args, idempotencyKey: randomUUID() } : args;

    for (let attempt = 0; ; attempt++) {
      const delay = this.#delays[attempt];
      let result: CallToolResult;
      try {
        result = (await this.#send("tools/call", { name, arguments: input }, signal)) as CallToolResult;
      } catch (error) {
        if (signal.aborted) throw error;
        const retryable =
          error instanceof NoAnswerError ||
          (error instanceof UpstreamError && RETRY_STATUS.has(error.status));
        if (!retryable) throw error;
        if (delay === undefined) throw new Error(noAnswerMessage(error as Error, paid, input.idempotencyKey));
        await sleep(delay, undefined, { signal });
        continue;
      }

      const code = toolErrorCode(result);
      // The first try of this same call is still running on the server: wait for its result.
      if (code === "idempotency_key_in_progress" && attempt > 0 && delay !== undefined) {
        await sleep(delay, undefined, { signal });
        continue;
      }
      // The account holds as many keys as it can: the call still works without one.
      if (code === "idempotency_quota_exceeded" && ownKey) {
        ownKey = false;
        input = args;
        continue;
      }
      return result;
    }
  }

  async #send(
    method: string,
    params: Record<string, unknown>,
    signal: AbortSignal,
  ): Promise<Record<string, unknown>> {
    const id = ++this.#nextId;
    const timeout = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
    let response: Response;
    let text: string;
    try {
      response = await this.#fetch(this.#url, {
        method: "POST",
        // A redirect could take the API key to another host.
        redirect: "error",
        signal: AbortSignal.any([signal, timeout]),
        headers: {
          authorization: `Bearer ${this.#apiKey}`,
          "content-type": "application/json",
          accept: "application/json, text/event-stream",
          "user-agent": `mobsi-mcp/${VERSION}`,
          "mcp-protocol-version": PROTOCOL_VERSION,
          "mcp-method": method,
          ...(method === "tools/call" ? { "mcp-name": String(params.name) } : {}),
        },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id,
          method,
          params: {
            ...params,
            _meta: {
              "io.modelcontextprotocol/protocolVersion": PROTOCOL_VERSION,
              "io.modelcontextprotocol/clientInfo": { name: "mobsi-mcp", version: VERSION },
              "io.modelcontextprotocol/clientCapabilities": {},
            },
          },
        }),
      });
      text = await response.text();
    } catch (error) {
      if (signal.aborted) throw error;
      const reason = timeout.aborted ? `no answer in ${REQUEST_TIMEOUT_MS / 1000} seconds` : causeOf(error);
      throw new NoAnswerError(`Could not reach ${this.#url.host}: ${reason}`);
    }

    const message = readMessage(response.headers.get("content-type"), text, id);
    if (message?.error) {
      throw new UpstreamError(message.error.message, response.status, message.error.data?.code ?? null);
    }
    if (!response.ok)
      throw new UpstreamError(`MobSI answered with HTTP ${response.status}.`, response.status);
    if (!message?.result) throw new NoAnswerError(`${this.#url.host} sent an answer that is not MCP`);
    return message.result;
  }
}

function readMessage(contentType: string | null, text: string, id: number): JsonRpcMessage | null {
  const candidates = contentType?.startsWith("text/event-stream")
    ? text
        .split(/\r?\n\r?\n/)
        .map((event) =>
          event
            .split(/\r?\n/)
            .filter((line) => line.startsWith("data:"))
            .map((line) => line.slice(5).trimStart())
            .join("\n"),
        )
        .filter(Boolean)
    : [text];
  for (const candidate of candidates) {
    try {
      const message = JSON.parse(candidate) as JsonRpcMessage | null;
      if (message && (message.error || (message.result && message.id === id))) return message;
    } catch {
      // Not JSON (a proxy's HTML page, a keep-alive): not our message.
    }
  }
  return null;
}

/** The `code` of a failed tool result. MobSI sends it as JSON in the second text block. */
export function toolErrorCode(result: CallToolResult): string | null {
  if (!result.isError) return null;
  for (const block of result.content) {
    if (block.type !== "text") continue;
    try {
      const code = (JSON.parse(block.text) as { error?: { code?: unknown } } | null)?.error?.code;
      if (typeof code === "string") return code;
    } catch {
      // The readable text of the error.
    }
  }
  return null;
}

function causeOf(error: unknown): string {
  const cause = (error as { cause?: { code?: string; message?: string } }).cause;
  return cause?.code ?? cause?.message ?? (error as Error).message;
}

function noAnswerMessage(error: Error, paid: boolean, key: unknown): string {
  if (!paid) return `${error.message}. Try again in a moment.`;
  return `${error.message}. The call may have run. To get its result without paying twice, call the tool again with the same arguments and idempotencyKey "${key}" (valid for 24 hours). ${APP_URL}/billing lists what was charged.`;
}
