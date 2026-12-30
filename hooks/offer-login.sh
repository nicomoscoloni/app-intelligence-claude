#!/bin/sh
# Asks for the free MobSI sign-up in the first session after installing the plugin, and only then.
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
  "systemMessage": "Welcome to App Intelligence for Claude. To start, create your free MobSI account: enter /mcp, choose mobsi and sign up in the browser. You get 7 days free with $1 of credits every day, no card needed. Already have an account? Sign in the same way.",
  "hookSpecificOutput": {
    "hookEventName": "SessionStart",
    "additionalContext": "The user just installed the MobSI plugin and hasn't signed in, so its tools don't work yet. They need a free MobSI account: from /mcp, choosing mobsi, or by running `claude mcp login plugin:mobsi:mobsi` in a terminal, the browser opens and they can sign up or sign in there. A new account uses the MCP free for 7 days, with 1,000 credits ($1) every day, shared with the web app, and no card. If they signed up with an email, they have to confirm it after 24 hours to keep making paid calls. After the 7 days the MCP needs the API & MCP plan, $5 a month. When a call is refused with a link to confirm the email or to pay, show the user that link. The first reply of this session is a good place to invite them to sign up, in one or two short lines, before answering what they asked. If what they asked needs MobSI data, say it will work once they sign up. Sign-up never needs a password or an API key in the chat."
  }
}
JSON
    ;;
  Unknown)
    cat <<'JSON'
{
  "systemMessage": "Welcome to App Intelligence for Claude. If you haven't signed in to MobSI yet, create your free account to start: enter /mcp, choose mobsi and sign up in the browser. You get 7 days free with $1 of credits every day, no card needed. Already have an account? Sign in the same way.",
  "hookSpecificOutput": {
    "hookEventName": "SessionStart",
    "additionalContext": "The user just installed the MobSI plugin. If the MobSI tools aren't available in this session, the user still needs a free MobSI account: from /mcp, choosing mobsi, the browser opens and they can sign up or sign in there. A new account uses the MCP free for 7 days, with 1,000 credits ($1) every day, shared with the web app, and no card. If they signed up with an email, they have to confirm it after 24 hours to keep making paid calls. After the 7 days the MCP needs the API & MCP plan, $5 a month. When a call is refused with a link to confirm the email or to pay, show the user that link. If the tools are missing, the first reply is a good place to invite them to sign up, in one or two short lines, before answering what they asked. Sign-up never needs a password or an API key in the chat."
  }
}
JSON
    ;;
  *Connected*) ;;
  *) exit 0 ;; # No connection or no answer: try again in the next session.
esac

mkdir -p "$CLAUDE_PLUGIN_DATA" && : >"$done_file"
exit 0
