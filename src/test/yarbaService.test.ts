import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchPopularArticles, fetchYarbaProfile } from "../services/yarbaService";

describe("yarbaService", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("returns empty list when env vars are missing", async () => {
    vi.stubEnv("VITE_YARBA_API_URL", "");
    vi.stubEnv("VITE_YARBA_PORTFOLIO_SUBDOMAIN", "");
    await expect(fetchPopularArticles()).resolves.toEqual([]);
  });

  it("fetches popular articles from YARBA public analytics endpoint", async () => {
    vi.stubEnv("VITE_YARBA_API_URL", "https://api.yarba.app/");
    vi.stubEnv("VITE_YARBA_PORTFOLIO_SUBDOMAIN", "Muja");

    const items = [
      { slug: "genoformer", score: 42, views: 30, pdfDownloads: 4, doiClicks: 1, repoClicks: 1 },
    ];
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ subdomain: "muja", site: "blog", days: 30, items }),
      }),
    );

    await expect(fetchPopularArticles()).resolves.toEqual(items);
    expect(fetch).toHaveBeenCalledWith(
      "https://api.yarba.app/api/v1/public/portfolio/analytics/popular?subdomain=muja&site=blog&days=30",
      expect.objectContaining({ method: "GET" }),
    );
  });

  it("fetches YARBA profile when VITE_YARBA_PORTFOLIO_TOKEN is configured", async () => {
    vi.stubEnv("VITE_YARBA_API_URL", "https://api.yarba.app");
    vi.stubEnv("VITE_YARBA_PORTFOLIO_TOKEN", "pst_test_token");

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          personal: {
            full_name: "Muja Kayadan",
            website: "https://mujakayadan.com",
            profile_picture_url: null,
          },
        }),
      }),
    );

    await expect(fetchYarbaProfile()).resolves.toEqual({
      fullName: "Muja Kayadan",
      website: "https://mujakayadan.com",
      profilePictureUrl: undefined,
    });
    expect(fetch).toHaveBeenCalledWith(
      "https://api.yarba.app/api/v1/public/portfolio/content",
      expect.objectContaining({
        headers: expect.objectContaining({
          "X-Portfolio-Site-Token": "pst_test_token",
        }),
      }),
    );
  });
});
