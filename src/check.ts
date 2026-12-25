import type { Config } from "./config.js";
import { NO_KEY_MESSAGE } from "./server.js";
import { Upstream } from "./upstream.js";

type Usage = {
  plan: { state: string };
  balanceMicros: number;
  includedCredits: { limitMicros: number; usedMicros: number };
};

const usd = (micros: number) => `$${(micros / 1_000_000).toFixed(2)}`;

/** `--check`: one free call that proves the key works. Never prints the key. */
export async function check(config: Config): Promise<{ ok: boolean; text: string }> {
  if (config.apiKey === null) return { ok: false, text: NO_KEY_MESSAGE };
  try {
    const upstream = new Upstream({ url: config.url, apiKey: config.apiKey });
    const result = await upstream.callTool(
      "get_usage",
      {},
      { paid: false, signal: AbortSignal.timeout(30_000) },
    );
    if (result.isError) {
      const [first] = result.content;
      return { ok: false, text: first?.type === "text" ? first.text : "MobSI refused the call." };
    }
    const usage = result.structuredContent as Usage;
    const left = usage.includedCredits.limitMicros - usage.includedCredits.usedMicros;
    return {
      ok: true,
      text: [
        "The API key works.",
        `Plan: ${usage.plan.state}`,
        `Balance: ${usd(usage.balanceMicros)}`,
        `Included credits left today: ${usd(Math.max(0, left))}`,
      ].join("\n"),
    };
  } catch (error) {
    return { ok: false, text: (error as Error).message };
  }
}
