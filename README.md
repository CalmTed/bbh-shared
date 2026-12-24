# bbh-shared

The shared **client↔server contract** for Bible by Heart, depended on by both repos:

- `bible-by-heart` — the Expo / React Native app
- `bbh-api` — the Express / sqlite API

This is **not a monorepo merge**. It is a small standalone package that holds only
what genuinely crosses the network or is otherwise duplicated verbatim between the
two codebases. Learning-data models (full user,
passage, history, settings) are intentionally **not** here yet — they arrive with the
sync feature.

## What's inside (`src/`)

| Module | Contents |
|---|---|
| `apiVersion.ts` | `API_VERSION`, `API_COMPATIBILITY` table, `isApiVersionCompatible()`, `ApiVersionResponse` |
| `endpoints.ts` | `API_ENDPOINTS` (endpoint paths, single source of truth) + name/path types |
| `auth.ts` | request/response DTOs for the user/auth endpoints (create, login, refresh, edit, password reset) |
| `sync.ts` | the sync call (`SyncAsk`, `SyncAnswer`), each part's record, `SYNC_LIMITS`, how a log's sum is made |
| `statistics.ts` | the call that adds a phone's anonymous day totals (`StatisticsAsk`) |
| `primitives.ts` | `AddressType` and the `PASSAGELEVEL` / `TESTLEVEL` enums (duplicated verbatim today) |
| `index.ts` | barrel re-export |

### Drift this package resolves

- The app types auth payloads as `Record<string, any>` in `src/services/fetch.ts`;
  the DTOs here replace that guesswork.
- `API_VERSION` is hardcoded independently in the app and served from the API's
  `package.json`; both must equal the value here.
- The API's address type had non-null `endChapterNum`/`endVerseNum`; the app allows
  `null`. The shared `AddressType` keeps the app's (correct) nullable shape.

## Build / test

Zero runtime dependencies. Dev deps: `typescript`, `@types/node`.

```
npm install
npm run lint    # tsc --noEmit
npm test        # builds, then runs node:test on the compiled output
npm run build   # emits dist/ (CommonJS + .d.ts)
```

## Consuming it from the two repos (wired 2026-07-11)

Both repos now depend on this package at `#v0.0.1`. Initial consumption: the app sources
`API_VERSION`; the server sources `AddressType`, `PASSAGELEVEL`, `TESTLEVEL`. Still to
migrate (future tasks): the app's `API_LINK` → `API_ENDPOINTS`, auth bodies → the DTOs
here, and the divergent user models.

**Decision (2026-07-11): public GitHub repo, consumed as a git dependency.** The whole
project is open source and this package holds nothing secret (endpoint paths, API
version, type shapes — all already ship inside the app bundle), so a public repo needs
**no registry, no publish step, and no CI auth**. Each repo depends on a pinned ref:

```jsonc
// bible-by-heart/package.json and bbh-api/package.json
"dependencies": {
  "bbh-shared": "github:CalmTed/bbh-shared#v0.0.1"
}
```

How it resolves: `npm ci` / `yarn install` clones the public repo at that ref and uses
its **committed `dist/`** (compiled JS + `.d.ts`) directly — no build step at install.
(`dist/` is committed on purpose: Yarn 1 does not run a git dep's `prepare` script, so
building on install is not portable. See `.gitignore`.) Public repo ⇒ the git clone
needs no token in GitHub Actions. Pin by **tag** (`#v0.0.1`) or commit SHA for
reproducible installs; cut a new tag whenever the contract changes.

Wiring each repo is a separate per-repo task (swap the local copies of these types for
`import { … } from "bbh-shared"`). Until then this package builds and is tested on its
own, and both repos still hold their own copies.

### Release checklist (when the contract changes)

1. Bump `version` in `package.json` and `API_VERSION` in `src/apiVersion.ts` (and add
   the new entry to `API_COMPATIBILITY`) if the wire changed.
2. **`npm run build`** (regenerate the committed `dist/`) and `npm test`.
3. Commit `src/` **and** `dist/`, then tag: `git tag v0.0.x && git push --tags`.
4. Bump the `#v0.0.x` ref in each consuming repo's `package.json`.
