# Contributing

Thanks for helping. Open an issue first if the change is big, so nobody works twice.

## What fits here

- **Recipes** in [`skills`](skills): whole jobs an agent can do with these tools. The best way to contribute.
- **Examples** and setup guides for other clients.
- Fixes to the local server.

The tools themselves, their data and their prices live in the hosted service. To ask for a new tool or report wrong data, open an issue.

## Working on the code

You need Node.js 20 or later.

```bash
npm install
npm run check      # format and lint
npm run typecheck
npm test
npm run docs:check # the tool tables match the catalog
```

The tests start a fake MobSI server, so they need no key and spend nothing. To try your build against the real one:

```bash
npm run build
MOBSI_API_KEY=mbs_... node dist/cli.js --check
```

`catalog/tools.json`, `docs/tools.md` and the tables in the README are generated. Don't edit them by hand: `MOBSI_API_KEY=mbs_... npm run catalog` refreshes all three with free calls.

## Writing a recipe

- One job per skill, in `skills/<name>/SKILL.md`, with a description that says when to use it.
- Start with the free tools, say what the rest costs, and ask before spending.
- Say which numbers are estimates.
- Test it with a real agent, and tell us in the pull request what you asked and what it did.
