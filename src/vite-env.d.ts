/// <reference types="vite/client" />
/// <reference types="vitest/globals" />
/// <reference types="@testing-library/jest-dom" />

interface ImportMetaEnv {
  readonly VITE_YARBA_API_URL?: string;
  readonly VITE_YARBA_PORTFOLIO_SUBDOMAIN?: string;
  readonly VITE_YARBA_PORTFOLIO_TOKEN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
