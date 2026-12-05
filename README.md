# Muja Kayadan — Blog

Personal technical blog hosted at [blog.mujakayadan.com](https://blog.mujakayadan.com), built with React 19, TypeScript, Vite 8, Tailwind CSS 4, and an integrated AI assistant powered by the [YARBA](https://www.yarba.app/) public portfolio chat API.

## Tech Stack

- **Framework:** React 19 + TypeScript 6
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS 4 (`@tailwindcss/vite`)
- **Routing & UI:** React Router 7, Framer Motion, React Markdown, FontAwesome
- **Quality & Testing:** Biome 2, Vitest 4, Testing Library
- **Package Manager:** pnpm (`>=24` Node.js)

## Getting Started

1. **Install dependencies:**

   ```bash
   pnpm install
   ```

2. **Configure environment variables:**

   Copy `.env.example` to `.env` and set your YARBA API details:

   ```bash
   cp .env.example .env
   ```

   ```env
   VITE_YARBA_API_URL=https://api.yarba.app
   VITE_YARBA_PORTFOLIO_SUBDOMAIN=muja
   ```

3. **Start the development server:**

   ```bash
   pnpm run dev
   ```

## Available Scripts

| Script | Description |
| --- | --- |
| `pnpm run dev` | Start Vite dev server |
| `pnpm run build` | Typecheck and build production bundle into `dist/` |
| `pnpm run preview` | Preview the production `dist/` bundle |
| `pnpm run lint` | Run Biome lint and format checks |
| `pnpm run format` | Format and fix files with Biome |
| `pnpm run typecheck` | Run TypeScript (`tsc --noEmit`) |
| `pnpm test` | Run Vitest unit and component tests |
| `pnpm run check` | Run Biome CI, TypeScript typecheck, and Vitest |
| `pnpm run validate` | Run full `check` and production `build` |

## Project Structure

```text
blog-mujakayadan/
├── .github/workflows/   # CI and S3/CloudFront deployment workflows
├── public/              # Static public assets
├── src/
│   ├── assets/          # Images, logo, and notification audio
│   ├── components/      # SharedChat widget and styles
│   ├── constants/       # Navigation links
│   ├── posts/           # Blog post content
│   ├── services/        # YARBA public portfolio chat API client
│   ├── test/            # Vitest setup and test suites
│   ├── App.tsx          # Routes and blog layout
│   ├── index.css        # Tailwind v4 theme and global styles
│   └── main.tsx         # Application entry point
├── .env.example         # Example environment variables
├── biome.json           # Biome formatter and linter config
├── package.json         # Dependencies and scripts (pinned versions)
├── tsconfig.json        # TypeScript configuration
├── vite.config.ts       # Vite + Tailwind v4 configuration
└── vitest.config.ts     # Vitest + jsdom configuration
```
