#!/bin/sh
# Offers the MobSI sign-in in the first session after installing the plugin, and only then.
# It asks Claude Code for the status of the server. It never opens a browser or reads credentials.

server="plugin:mobsi:mobsi"
done_file="${CLAUDE_PLUGIN_DATA:-}/login-offered"

[ -n "${CLAUDE_PLUGIN_DATA:-}" ] || exit 0
[ -e "$done_file" ] && exit 0

status=$("${CLAUDE_CODE_EXECPATH:-claude}" mcp get "$server" 2>/dev/null </dev/null) || exit 0

case "$status" in
  *"Needs authentication"*)
    cat <<'JSON'
{
  "systemMessage": "Welcome to App Intelligence for Claude. One step left: enter /mcp, choose mobsi and sign in with your MobSI account. You can create the account on the way.",
  "hookSpecificOutput": {
    "hookEventName": "SessionStart",
    "additionalContext": "The user just installed the MobSI plugin and hasn't signed in, so its tools don't work yet. The user signs in from /mcp, choosing mobsi, or by running `claude mcp login plugin:mobsi:mobsi` in a terminal. The browser opens and they can create the account there. The first reply of this session is a good place for one short line about it, before answering what they asked. Sign-in never needs a password or an API key in the chat."
  }
}
JSON
    ;;
  *Connected*) ;;
  *) exit 0 ;; # No connection or no answer: try again in the next session.
esac

mkdir -p "$CLAUDE_PLUGIN_DATA" && : >"$done_file"
exit 0
