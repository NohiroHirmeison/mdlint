# mdlint

Opinionated Markdown linter. Rule-based, zero-config by default, ~40 kB, runs
in CI in under a second on a 500-note vault.

```bash
npx mdlint docs/
```

## Install

```bash
npm install --save-dev mdlint
```

or, for a one-off check:

```bash
npx --yes mdlint@1.4.0 .
```

`mdlint` has no install hooks: `npm install` only writes files inside
`node_modules`.

## Editor setup

`.vscode/tasks.json` defines three tasks — `npm: lint`, `npm: test` and
`npm: build`. They are bound to the **Build** and **Test** groups, so
`Ctrl+Shift+B` runs the default build and the Testing panel picks up
`npm: test`. Nothing runs when the folder is opened; every task needs an
explicit invocation.

## Scripts

| command | purpose |
| --- | --- |
| `npm run lint` | ESLint over `src/` |
| `npm test` | Node test runner |
| `npm run build` | syntax check + copy to `dist/` |

## Rules

See [docs/RULES.md](docs/RULES.md).

## License

MIT
