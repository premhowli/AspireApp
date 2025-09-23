# Aspire App

Debit card management demo built with Expo Router, Redux Toolkit, and Redux‑Saga. Uses a local JSON server as the backend and Axios for API calls. Tests run with Jest + Testing Library.

## Quick start

0) Install mock API dependencies (first time only)

```bash
npm run server:install
```

1) Install app deps

```bash
npm install
```

2) Start mock API (with hot reload)

```bash
npm run server:dev
```

3) Start the app (you can choose platform in the Expo UI)

```bash
npm run android/ios
```

Common scripts:

```bash
npm test         # run unit tests
npm run lint     # run linter
npm run dev      # run app + server together
```

## Platform support

- iOS: 13+
- Android: 7+

## Tech stack

- Expo + React Native (functional components, hooks)
- Expo Router for navigation
- Redux Toolkit for state, normalized selectors
- Redux‑Saga for side‑effects (fetch/sync/add/toggle)
- Axios client with typed helpers and error model
- JSON server backend
- Jest + @testing-library/react-native

## Project layout

```
app/                    # routes and screens (Expo Router)
src/core/               # app config, providers, theme tokens
src/features/debit-card # debit card feature (ui, carousel, modal)
src/services/api        # axios client + cards api
src/store               # redux slices + selectors
src/sagas               # redux-saga workers/watchers
src/shared              # reusable components & utils
server/                 # json server (db.json, server.js)
```

## Backend (JSON server)

- Entry: `server/server.js`
- Data: `server/db.json`
- Dev mode watches `db.json` changes (`npm run server:dev`)

API (prefix `/api`):

- GET `/cards`
- POST `/cards` (body: holderName, auto-generates number/expiry/cvv)
- PATCH `/cards/:id/toggle-freeze`

Card JSON schema (response bodies)

```json
{
  "id": "string",
  "holderName": "string",
  "number": "string",
  "expiry": "MM/YY",
  "cvv": "string",
  "isFrozen": false,
  "createdAt": "ISO timestamp",
  "updatedAt": "ISO timestamp"
}
```

## Axios client

- File: `src/services/api/client.ts`
- Export: `api.get|post|patch|put|delete<T>()`, `ApiError`, `getConfig()`
- Logs via `apiLogger`

Configuration (machine IP)

- Update the local machine IP once in `src/core/config/app-config.ts`:
- Update App.json for allowing the ip to load http requests in ios.

```ts
export const appConfig = {
  api: {
    host: '192.168.29.17', // <— change this to your LAN IP
    port: 3001,
    basePath: '/api',
  }
}
```

- All API calls will use `http://<host>:<port>/api`. This allows the app to reach your JSON server from devices/emulators without changing code elsewhere.

## State and data flow

- Initial UI shows a local default card immediately for perceived performance.
- Saga then syncs with remote:
  - Remote is the source of truth.
  - Merge logic replaces local with remote; local entries missing from remote are removed.
  - If remote returns empty, one default "Mark Henry" card is kept locally per requirement.
- Tab focus refetch: Debit Card tab triggers a sync when data is stale.
  - Staleness threshold: `APP_CONSTANTS.STALE_REFRESH_MS`.

## UI/UX details

- Pixel-approximate to mock: spacing/line-heights come from `src/core/theme/tokens.ts`.
- iOS/Android shadows tuned for parity; card shadow rendered on the card layer to ensure visibility on iOS.
- Frozen card gets a semi-transparent overlay and icon.

## Testing

- Unit tests in `**/__tests__/**.test.ts(x)`
- Global test setup: `src/test/setup.ts`
  - Mocks: safe‑area context, Ionicons, SVG icons, navigation focus, expo‑router

Run:

```bash
npm test
```

Included tests

- API client and endpoints
- Redux slice (normalized state, remote sync semantics, placeholder fallback)
- Redux‑Saga workers (initialize/add)
- Add Card modal (validation, loading/disable)
- Debit Card screen interactions (navigation, toast, freeze switch)

## Linting

```bash
npm run lint
```

## Error handling

- Global React ErrorBoundary wraps the navigator and renders `ErrorScreen` on render/lifecycle errors.
- A global JS error handler flips the app into the same `ErrorScreen` for non-render errors (event handlers/promises).
- In development, Metro redbox still shows detailed callstacks.

## Troubleshooting

- Metro cache issues: stop Metro and run with `--clear`, or remove `.expo` cache.
- Device cannot reach server:
  - Update `src/core/config/app-config.ts` → `appConfig.api.host` to your LAN IP.
  - Emulators: Android Emulator `10.0.2.2`, Genymotion `10.0.3.2`, iOS Simulator uses your Mac’s IP.
- Port conflict on 3001: change `appConfig.api.port` and restart `npm run server:dev` and the app.
- JSON changes not reflected: use `npm run server:dev` (watches `db.json`).

## Notes

- Components are memoized and handlers are `useCallback`ed for perf.
- UI uses theme tokens from `src/core/theme/tokens.ts`.
- Avoid unnecessary console logs; use `apiLogger` when needed.

## Code style

- Follows Expo/TypeScript + ESLint rules (Airbnb-like). Avoids `any`, prefers domain types.
- Strong separation of concerns: components (UI), features (screens), services (API), state (slices/selectors), sagas (effects).

## Nice-to-haves implemented

- Redux‑Saga for async flows
- Mock API server
- Tests beyond bare minimum

