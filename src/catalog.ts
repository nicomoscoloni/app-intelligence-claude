import { readFileSync } from "node:fs";

import type { Tool } from "@modelcontextprotocol/server";

import type { Config, Toolset } from "./config.js";

export type Catalog = { instructions: string; tools: Tool[] };

/** The tools as they were when this version was published. Used without an API key or without a connection. */
export function bundledCatalog(): Catalog {
  return JSON.parse(readFileSync(new URL("../catalog/tools.json", import.meta.url), "utf8")) as Catalog;
}

const TOOLSET_OF: Record<string, Toolset> = {
  search_apps: "apps",
  get_app: "apps",
  get_app_audience: "apps",
  get_app_videos: "apps",
  get_app_downloads: "apps",
  request_sdk_analysis: "apps",
  get_sdk_analysis_status: "apps",
  list_keywords: "apps",
  search_reviews: "apps",
  search_companies: "companies",
  get_company: "companies",
  get_developer_contact: "companies",
  search_publishers: "companies",
  get_publisher: "companies",
  list_sdks: "sdks",
  get_sdk: "sdks",
  get_sdk_adoption: "sdks",
  list_sdk_changes: "sdks",
  compare_sdks: "sdks",
  follow_in_radar: "radar",
  follow_search_in_radar: "radar",
  list_radar_searches: "radar",
  unfollow_in_radar: "radar",
  list_radar_follows: "radar",
  get_radar_summary: "radar",
  list_radar_changes: "radar",
  list_charged_requests: "account",
  save_report: "account",
  get_report: "account",
  list_reports: "account",
  set_report_visibility: "account",
  delete_report: "account",
};

/** Free helpers the other tools rely on: they are in every selection. */
export const ALWAYS_ON = new Set(["list_filter_options", "search_sdks_catalog", "get_usage"]);

/** The group of a tool. A tool newer than this version has none, and only shows when no group is selected. */
export const toolsetOf = (name: string): Toolset | null =>
  Object.hasOwn(TOOLSET_OF, name) ? (TOOLSET_OF[name] ?? null) : null;

/** Every tool that can spend credits takes an `idempotencyKey`, and only those do. */
export const isPaid = (tool: Tool): boolean =>
  Object.hasOwn((tool.inputSchema.properties as object | undefined) ?? {}, "idempotencyKey");

export function selectTools(
  tools: Tool[],
  { toolsets, freeOnly }: Pick<Config, "toolsets" | "freeOnly">,
): Tool[] {
  return tools.filter((tool) => {
    if (freeOnly && isPaid(tool)) return false;
    if (toolsets === null || ALWAYS_ON.has(tool.name)) return true;
    const toolset = toolsetOf(tool.name);
    return toolset !== null && toolsets.includes(toolset);
  });
}
