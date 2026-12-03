# Repository Guidelines

## Project Structure & Module Organization
- `web/` Cloudflare Worker app and UI. `web/app/` holds routes/components/assets, `web/worker/main.ts` is the Worker entry, `web/types/` keeps shared types, and `web/cloudflare.config.ts` is the deployment config.
- `packages/eslint-plugin-url-exists/` custom ESLint plugin (source in `packages/eslint-plugin-url-exists/src/`, build output in `packages/eslint-plugin-url-exists/dist/`).
- `pnpm-workspace.yaml` defines the monorepo workspace layout.

## Build, Test, and Development Commands
Run these from the repo root using the Node version in `web/.node-version`.
- `pnpm install` installs workspace dependencies.
- `pnpm --filter worker dev` runs the Worker locally with live reload via `cf dev`.
- `pnpm --filter worker build` bundles the Worker via `vite.config.ts`.
- `pnpm --filter worker typecheck` generates Cloudflare binding types and runs TypeScript without emitting files.
- `pnpm --filter worker lint` runs ESLint (Tailwind + URL checks included).
- `pnpm --filter worker format` formats with Prettier.
- `pnpm --filter worker test` runs Vitest.
- `pnpm --filter @mewhhaha/eslint-plugin-url-exists build` builds the ESLint plugin.
- `pnpm --filter @mewhhaha/eslint-plugin-url-exists lint` runs oxlint for the plugin.
- `pnpm --filter worker deploy` deploys with `cf deploy`.

Local dev and preview use `http://localhost:8787` for WebAuthn. Set `ZARAZ_LOCAL_ORIGIN` when using a different host or port, and provide `SECRET_KEY` in `web/.dev.vars`. Set `DEMO` in the local process environment for demo mode.

## Coding Style & Naming Conventions
- TypeScript ESM throughout; keep module files as `.ts`/`.tsx` and use `.mts` where the package already does.
- Formatting is Prettier‑driven; use the default 2‑space indentation and avoid manual alignment. Run `pnpm --filter worker format` before pushing.
- Follow ESLint configs at `web/eslint.config.mjs` and `packages/eslint-plugin-url-exists/eslint.config.mjs`.
- Route modules follow existing naming under `web/app/routes` (e.g. `_index.tsx`, dot/underscore segments). Keep new route names consistent with adjacent files.

## Testing Guidelines
- Vitest is wired for `web/`. Add tests as `*.test.ts` or `*.spec.ts` and run `pnpm --filter worker test`.
- No repo‑wide coverage thresholds are configured; add focused tests for new logic where practical.

## Commit & Pull Request Guidelines
- Commit history is informal and single‑line; some messages use a `fix:` prefix, but no strict convention is enforced. Prefer clear, imperative summaries (example: `fix: handle empty passkey list`).
- PRs should include a short summary, key commands run (or note “not run”), and screenshots for UI changes under `web/app`.
- Call out changes to Cloudflare bindings or environment variables and document any new secrets. Set local secrets in `web/.dev.vars` and manage deployed secrets with `cf workers secrets update`. Never commit secrets.
