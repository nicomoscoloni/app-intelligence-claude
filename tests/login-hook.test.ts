import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { beforeEach, describe, expect, it } from "vitest";

const script = fileURLToPath(new URL("../hooks/offer-login.sh", import.meta.url));

describe.skipIf(process.platform === "win32")("sign-in offer of the plugin", () => {
  let dir: string;
  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), "mobsi-hook-"));
  });

  /** Runs the hook with a stand-in for Claude Code that reports this status. */
  function run(status: string, exitCode = 0) {
    const claude = join(dir, "claude");
    writeFileSync(claude, `#!/bin/sh\necho "  Status: ${status}"\nexit ${exitCode}\n`, { mode: 0o755 });
    return execFileSync("sh", [script], {
      encoding: "utf8",
      env: { ...process.env, PATH: `${dir}:/usr/bin:/bin`, CLAUDE_PLUGIN_DATA: join(dir, "data") },
    });
  }

  it("offers it once when the server needs it", () => {
    const output = JSON.parse(run("! Needs authentication"));
    expect(output.systemMessage).toContain("/mcp");
    expect(output.systemMessage).toContain("create your free MobSI account");
    expect(output.hookSpecificOutput.hookEventName).toBe("SessionStart");
    expect(run("! Needs authentication")).toBe("");
  });

  it("says nothing to someone who is already signed in", () => {
    expect(run("√ Connected")).toBe("");
  });

  it("tries again later when the status is unknown", () => {
    expect(run("× Failed to connect")).toBe("");
    expect(run("", 1)).toBe("");
    expect(run("! Needs authentication")).not.toBe("");
  });

  it("still offers it once when `claude` isn't in the PATH", () => {
    const env = { PATH: "/usr/bin:/bin", CLAUDE_PLUGIN_DATA: join(dir, "data") };
    const start = () => execFileSync("sh", [script], { encoding: "utf8", env });
    expect(JSON.parse(start()).systemMessage).toContain("If you haven't signed in to MobSI yet");
    expect(start()).toBe("");
  });
});
