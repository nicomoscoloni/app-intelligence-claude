"""Ask Claude a question about the app market. Claude calls MobSI by itself, with no agent loop to write.

    pip install anthropic
    export ANTHROPIC_API_KEY=... MOBSI_API_KEY=mbs_...
    python ask_claude.py "Compare the five biggest meditation apps on Google Play"

Only the tools listed in TOOLS are on, so this script can't unlock a contact.
"""

import os
import sys

import anthropic

MODEL = "claude-opus-5-6"
TOOLS = ["search_apps", "get_app", "get_app_downloads", "list_filter_options", "search_sdks_catalog"]


def main(question: str) -> None:
    client = anthropic.Anthropic()
    with client.beta.messages.stream(
        model=MODEL,
        max_tokens=16000,
        thinking={"type": "adaptive"},
        # If the model declines a request, the API retries it on another model.
        betas=["mcp-client-2025-11-20", "server-side-fallback-2026-07-01"],
        fallbacks="default",
        mcp_servers=[
            {
                "type": "url",
                "url": "https://mcp.mobsi.store/",
                "name": "mobsi",
                "authorization_token": os.environ["MOBSI_API_KEY"],
            }
        ],
        tools=[
            {
                "type": "mcp_toolset",
                "mcp_server_name": "mobsi",
                "default_config": {"enabled": False},
                "configs": {name: {"enabled": True} for name in TOOLS},
            }
        ],
        messages=[{"role": "user", "content": question}],
    ) as stream:
        for text in stream.text_stream:
            print(text, end="", flush=True)
        message = stream.get_final_message()
    print()
    if message.stop_reason != "end_turn":
        print(f"Stopped early: {message.stop_reason}", file=sys.stderr)


if __name__ == "__main__":
    if len(sys.argv) != 2 or not os.environ.get("MOBSI_API_KEY"):
        raise SystemExit(__doc__)
    main(sys.argv[1])
