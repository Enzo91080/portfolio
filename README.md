# Portfolio

Personal Full-Stack portfolio, dressed as a fictional code editor. Each page is a file
open in a tab: the explorer is the navigation, the active tab follows the visible
section and the status bar holds the language and theme switches.

## Stack

| Layer    | Tech                                                           |
| -------- | -------------------------------------------------------------- |
| Frontend | Next.js 16 (App Router), TypeScript, Tailwind CSS 4, shadcn/ui |
| Backend  | NestJS 12, REST                                                |
| Data     | PostgreSQL, Prisma 7                                           |
| Tooling  | pnpm workspaces, Turborepo, Docker                             |

## Layout

```
apps/
  web/        Next.js site — routes under src/app/[locale] (fr, en)
  api/        NestJS REST API — /health, POST /contact
packages/
  config/     Shared tsconfig, ESLint and Prettier
  contracts/  Zod schemas and types shared by web and api
  content/    FR/EN copy, typed (SiteContent)
```

- **Editor shell** lives in `apps/web/src/components/ide/` (title bar, explorer, tabs,
  gutter, status bar). Home sections are in `components/sections/`, case studies in
  `components/case-study/`. The file tree shown in the explorer is `src/lib/ide-files.ts`.
- **Design tokens** live in `apps/web/src/app/globals.css` (dark default on `:root`,
  light under `[data-theme="light"]`). Colours follow syntax roles (`kw`, `str`, `fn`,
  `num`, `comment`) plus one amber `accent`. Fonts: JetBrains Mono and IBM Plex Sans.
- **Theme**: an inline script in `<head>` applies the stored theme before paint
  (`localStorage.theme`); motion is limited to the typed lead and the caret, both off
  under `prefers-reduced-motion`.
- **Copy** is never hard-coded in components: edit `packages/content/src/{fr,en}.ts`.
- **Images**: set `image` on any `Media` entry in the content package; until then a
  described placeholder renders in its place.

## Getting started

```bash
corepack enable
pnpm install
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
docker compose up -d postgres
pnpm --filter @portfolio/api prisma:deploy
pnpm dev
```

Web: http://localhost:3000 — API: http://localhost:4000/health

## Scripts

```bash
pnpm build        # all packages and apps
pnpm lint
pnpm typecheck
docker compose up --build   # full stack
```
