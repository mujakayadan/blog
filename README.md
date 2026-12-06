# Muja Kayadan — Research & Engineering Blog

Editorial research journal and engineering blog hosted at [blog.mujakayadan.com](https://blog.mujakayadan.com), built with React 19, TypeScript 7, Vite 8, Tailwind CSS 4, KaTeX math rendering, and an integrated AI assistant powered by the [YARBA](https://www.yarba.app/) public portfolio chat API.

## Tech Stack

- **Framework:** React 19 + TypeScript 7
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS 4 (`@tailwindcss/vite`) with `Newsreader`, `Inter`, and `JetBrains Mono`
- **Content & Math:** `react-markdown` 10, `remark-gfm`, `remark-math`, `rehype-katex`, `katex`
- **Routing & UI:** React Router 7, Framer Motion, FontAwesome
- **Quality & Testing:** Biome 2, Vitest 5, Testing Library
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

3. **Import LaTeX research papers (optional, when updating from source repos):**

   ```bash
   pnpm run import:papers
   ```

   Reads LaTeX sources (`MONARCHY_PAPER_DIR` and `GENOFORMER_PAPER_DIR`, defaulting to sibling `../../monarchy-vs-democracy/paper` and `../../genoformer/paper`), converts sections, tables, figures, math, and BibTeX citations into `src/generated/papers.ts`, and copies PDFs/PNG figures into `public/papers/`.

   Upstream paper repositories also trigger `.github/workflows/sync-papers.yml` automatically via `repository_dispatch` (`paper-updated`, authenticated with a `BLOG_DISPATCH_TOKEN` secret in those repos), which re-runs `import:papers`, commits any changes to `main`, and invokes `deploy.yml`.

4. **Start the development server:**

   ```bash
   pnpm run dev
   ```

## Available Scripts

| Script | Description |
| --- | --- |
| `pnpm run dev` | Start Vite dev server |
| `pnpm run import:papers` | Ingest LaTeX papers, figures, and PDFs into `src/generated/papers.ts` and `public/papers/` |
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
├── .github/workflows/       # CI and S3/CloudFront deployment workflows
├── public/
│   └── papers/              # Generated paper PDFs and PNG figures by slug
├── scripts/
│   └── import-papers.mjs    # LaTeX/BibTeX -> Markdown/TS paper ingestion script
├── src/
│   ├── assets/              # Images, logo, and notification audio
│   ├── components/
│   │   ├── PaperReader.tsx  # Editorial paper reader (TOC, EN/TR switch, BibTeX, KaTeX, lightbox)
│   │   ├── SharedChat.css   # Editorial chat widget styles
│   │   └── SharedChat.tsx   # YARBA AI assistant widget
│   ├── constants/           # Navigation links
│   ├── generated/
│   │   └── papers.ts        # Generated PublicationEntry[] from LaTeX sources
│   ├── posts/
│   │   └── chatbot.ts       # Engineering article (PublicationEntry)
│   ├── services/            # YARBA public portfolio chat API client
│   ├── test/                # Vitest setup and test suites
│   ├── types/
│   │   └── content.ts       # PublicationEntry, PaperLanguageVariant, CitationItem, TocHeading
│   ├── App.tsx              # Editorial masthead, category filters, and routes
│   ├── index.css            # Tailwind v4 theme, KaTeX CSS, and .editorial-prose styles
│   └── main.tsx             # Application entry point
├── .env.example             # Example environment variables
├── biome.json               # Biome formatter and linter config
├── package.json             # Dependencies and scripts (pinned versions)
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite + Tailwind v4 configuration
└── vitest.config.ts         # Vitest + jsdom configuration
```
