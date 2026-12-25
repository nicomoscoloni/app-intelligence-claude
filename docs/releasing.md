# Releasing a version

1. Refresh the catalog if the tools changed: `MOBSI_API_KEY=mbs_... npm run catalog`.
2. Set the new version in `package.json`, `package-lock.json`, `server.json` (twice) and `.claude-plugin/plugin.json`. A test fails if they differ.
3. Describe it in `CHANGELOG.md` and merge to `main`.
4. Push the tag: `git tag v1.0.1 && git push origin v1.0.1`.

The [release workflow](../.github/workflows/release.yml) runs the checks, publishes to npm and then to the [MCP Registry](https://registry.modelcontextprotocol.io). It stores no tokens: npm and the registry recognize this repository. If it fails halfway, run it again.

## The first version

npm only recognizes a repository for a package that already exists, so the first version goes up by hand, once this repository is public:

```bash
npm login
npm ci
npm publish
```

Then, on npmjs.com, open the package's **Settings → Trusted publishing**, choose GitHub Actions and enter `netsocks`, `mobsi-mcp` and `release.yml`. Push the `v1.0.0` tag: the workflow sees that npm already has the version and publishes it to the registry.
