# bbh-shared

The shared **client↔server contract** for Bible by Heart, depended on by both repos:

- `bible-by-heart` — the Expo / React Native app
- `bbh-api` — the Express / sqlite API

This is **not a monorepo merge**. It is a small standalone package that holds only
what genuinely crosses the network or is otherwise duplicated verbatim between the
two codebases (STRATEGY §4.1, ARCHITECTURE §4). Learning-data models (full user,
passage, history, settings) are intentionally **not** here yet — they arrive with the
sync feature (STRATEGY §6.2).

## What's inside (`src/`)

| Module | Contents |
|---|---|
| `apiVersion.ts` | `API_VERSION`, `API_COMPATIBILITY` table, `isApiVersionCompatible()`, `ApiVersionResponse` |
| `endpoints.ts` | `API_ENDPOINTS` (endpoint paths, single source of truth) + name/path types |
| `auth.ts` | request/response DTOs for the user/auth endpoints (create, login, refresh, edit, password reset) |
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

## Consuming it from the two repos (not yet wired)

Creating the package is step one. Wiring each repo to import from it is a separate,
per-repo task because it touches CI: both repos run `npm ci`, which cannot see a
sibling `file:../bbh-shared` path dependency (the other repo isn't checked out in the
Actions runner). Pick one before wiring — **decision left to Fedir**:

1. **Publish to a registry** (npm private pkg / GitHub Packages) and depend on a
   version. Cleanest for CI; needs auth setup.
2. **Git dependency** (`"bbh-shared": "github:CalmTed/bbh-shared#<tag>"`). No registry;
   pin by tag/commit.
3. **Path dependency + CI checkout** of the second repo in the workflow. Keeps local
   dev simple; makes CI workflows heavier.

Until then this package builds and is tested on its own. Both repos still hold their
own copies of these types; the next tasks replace those copies with imports from here.
