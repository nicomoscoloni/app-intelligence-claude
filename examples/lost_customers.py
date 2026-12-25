"""Apps that stopped using an SDK on Google Play, saved as CSV: a competitor's lost customers.

    pip install "mcp>=2"
    MOBSI_API_KEY=mbs_... python lost_customers.py "Unity Ads" 2026-10-01 > lost.csv

Needs Python 3.11 or later.
Reads up to MAX_PAGES pages of 30 apps ($0.03 at most each).
"""

import asyncio
import csv
import os
import sys
from typing import Any

import httpx2
from mcp import Client
from mcp.client.streamable_http import streamable_http_client
from mcp.types import TextContent

URL = os.environ.get("MOBSI_MCP_URL", "https://mcp.mobsi.store/")
MAX_PAGES = 3


async def call(client: Client, name: str, arguments: dict) -> Any:
    """Call a tool and return its data. A refused call, such as one without credits, raises."""
    result = await client.call_tool(name, arguments)
    if result.is_error:
        reason = result.content[0]
        raise RuntimeError(reason.text if isinstance(reason, TextContent) else f"{name} failed")
    return result.structured_content


async def main(sdk_name: str, since: str) -> None:
    http = httpx2.AsyncClient(headers={"x-api-key": os.environ["MOBSI_API_KEY"]}, timeout=60)
    async with http, Client(streamable_http_client(URL, http_client=http)) as client:
        found = await call(client, "search_sdks_catalog", {"store": "playstore", "q": sdk_name})
        # Older versions of the protocol send a list inside an object.
        sdks = found if isinstance(found, list) else found["result"]
        if not sdks:
            raise RuntimeError(f'No SDK matches "{sdk_name}".')
        sdk = sdks[0]
        print(f"SDK: {sdk['name']}", file=sys.stderr)

        out = csv.writer(sys.stdout)
        out.writerow(["detected_at", "app_id", "title", "installs"])
        arguments = {"store": "playstore", "sdkId": sdk["id"], "kind": "removed", "since": since}
        for _ in range(MAX_PAGES):
            page = await call(client, "list_sdk_changes", arguments)
            for change in page["items"]:
                app = change["app"]
                out.writerow([change["detectedAt"], app["key"], app["title"], app["installs"]])
            if not page["nextCursor"]:
                break
            arguments["cursor"] = page["nextCursor"]


if __name__ == "__main__":
    if len(sys.argv) != 3 or not os.environ.get("MOBSI_API_KEY"):
        raise SystemExit(__doc__)
    try:
        asyncio.run(main(sys.argv[1], sys.argv[2]))
    except Exception as error:
        # The client runs in a task group, which wraps what fails inside it.
        while isinstance(error, ExceptionGroup):
            error = error.exceptions[0]
        raise SystemExit(str(error)) from None
