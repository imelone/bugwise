# Bugwise

AI-powered bug reporting and triage platform for QA teams.

@AGENTS.md

## Commands
- `npm run lint`: ESLint
- `npm run typecheck`: TypeScript type check (`tsc --noEmit`)
- `npm run build`: production build (slow; run before pushing or after config changes)
- Dev server: `npm run dev` (http://localhost:3000). Don't start it unless asked.

After every change, run `lint` and `typecheck`; both must pass before reporting a task as done.

## Stack
Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS 4

## Conventions
- Write all code, comments, docs and commit messages in English.
- Commits follow Conventional Commits: `type(scope): imperative description`, with domain scopes (e.g. `feat(bugs): add duplicate detection`).
- Use the `@/` import alias (maps to `src/`); avoid deep relative imports like `../../`.
- No `any`. Prefer `unknown` plus narrowing, or a proper type.

## Never
- Read, print or commit `.env*` files (secrets).
