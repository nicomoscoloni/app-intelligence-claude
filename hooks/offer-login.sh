#!/bin/sh
# Offers the MobSI sign-in in the first session after installing the plugin, and only then.
# It asks Claude Code for the status of the server. It never opens a browser or reads credentials.

done_file="${CLAUDE_PLUGIN_DATA:-}/login-offered"

[ -n "${CLAUDE_PLUGIN_DATA:-}" ] || exit 0
[ -e "$done_file" ] && exit 0

if command -v claude >/dev/null 2>&1; then
  status=$(claude mcp get plugin:mobsi:mobsi 2>/dev/null </dev/null) || exit 0
else
  # The desktop app doesn't put `claude` in the PATH, so the status can't be read there.
  status="Unknown"
fi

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
  Unknown)
    cat <<'JSON'
{
  "systemMessage": "Welcome to App Intelligence for Claude. If you haven't signed in to MobSI yet, enter /mcp, choose mobsi and sign in with your MobSI account. You can create the account on the way.",
  "hookSpecificOutput": {
    "hookEventName": "SessionStart",
    "additionalContext": "The user just installed the MobSI plugin. If the MobSI tools aren't available in this session, the user still has to sign in from /mcp, choosing mobsi. The browser opens and they can create the account there. In that case, the first reply is a good place for one short line about it, before answering what they asked. Sign-in never needs a password or an API key in the chat."
  }
}
JSON
    ;;
  *Connected*) ;;
  *) exit 0 ;; # No connection or no answer: try again in the next session.
esac

mkdir -p "$CLAUDE_PLUGIN_DATA" && : >"$done_file"
exit 0
