# Bugwise

**AI-powered bug reporting and triage platform for QA teams.**

Bugwise helps QA teams report, organize and triage bugs faster. AI classifies new reports by severity and area, flags likely duplicates with semantic search, and summarizes long reports. Bugs can be linked to automated Playwright test runs.

> 🚧 **Status:** early development. See the [roadmap](#roadmap) for what's built and what's next.

## Roadmap

- [x] Project setup: Next.js App Router, strict TypeScript, ESLint, Tailwind CSS
- [ ] Bug reporting: create, edit, list, filter and search bugs
- [ ] Persistence with PostgreSQL
- [ ] Authentication and team roles
- [ ] AI triage: severity and area classification, report summaries
- [ ] Duplicate detection with semantic search (embeddings)
- [ ] Playwright test-run integration
- [ ] End-to-end test suite and CI pipeline

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16 (App Router), React 19, Tailwind CSS 4 |
| Language | TypeScript (strict) |
| Backend | Next.js Server Actions & Route Handlers, Node.js service *(planned)* |
| Database | PostgreSQL *(planned)* |
| AI | Claude API *(planned)* |
| Testing | Vitest, Playwright *(planned)* |
| CI | GitHub Actions *(planned)* |

## Getting started

**Prerequisites:** Node.js 20+ and npm.

```bash
git clone https://github.com/imelone/bugwise.git
cd bugwise
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Type-check with `tsc --noEmit` |

## Conventions

- Commits follow [Conventional Commits](https://www.conventionalcommits.org/).
- Imports use the `@/` alias, which maps to `src/`.
