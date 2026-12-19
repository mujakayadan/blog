export interface PopularArticleItem {
  slug: string;
  score: number;
  views: number;
  pdfDownloads: number;
  doiClicks: number;
  repoClicks: number;
}

export interface PopularArticlesResponse {
  subdomain: string;
  site: "blog" | "portfolio";
  days: number;
  items: PopularArticleItem[];
}

export interface YarbaProfile {
  fullName: string;
  website?: string;
  profilePictureUrl?: string;
}

const REQUEST_TIMEOUT_MS = 8000;

function getYarbaConfig() {
  const apiUrl = import.meta.env.VITE_YARBA_API_URL?.replace(/\/$/, "");
  const subdomain = import.meta.env.VITE_YARBA_PORTFOLIO_SUBDOMAIN?.trim().toLowerCase();
  const token = import.meta.env.VITE_YARBA_PORTFOLIO_TOKEN?.trim();
  return { apiUrl, subdomain, token };
}

export async function fetchPopularArticles({
  days = 30,
  site = "blog",
  signal,
}: {
  days?: number;
  site?: "blog" | "portfolio";
  signal?: AbortSignal;
} = {}): Promise<PopularArticleItem[]> {
  const { apiUrl, subdomain } = getYarbaConfig();
  if (!apiUrl || !subdomain || typeof fetch !== "function") return [];

  const params = new URLSearchParams({
    subdomain,
    site,
    days: String(days),
  });

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  if (signal) {
    signal.addEventListener("abort", () => controller.abort(), { once: true });
  }

  try {
    const response = await fetch(`${apiUrl}/api/v1/public/portfolio/analytics/popular?${params}`, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    if (!response.ok) return [];
    const data = (await response.json()) as Partial<PopularArticlesResponse>;
    return Array.isArray(data.items) ? data.items : [];
  } catch {
    return [];
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export async function fetchYarbaProfile(signal?: AbortSignal): Promise<YarbaProfile | null> {
  const { apiUrl, token } = getYarbaConfig();
  if (!apiUrl || !token || typeof fetch !== "function") return null;

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  if (signal) {
    signal.addEventListener("abort", () => controller.abort(), { once: true });
  }

  try {
    const response = await fetch(`${apiUrl}/api/v1/public/portfolio/content`, {
      method: "GET",
      headers: {
        "X-Portfolio-Site-Token": token,
        Accept: "application/json",
      },
      signal: controller.signal,
    });
    if (!response.ok) return null;
    const data = (await response.json()) as {
      personal?: {
        fullName?: string | null;
        full_name?: string | null;
        website?: string | null;
        profilePictureUrl?: string | null;
        profile_picture_url?: string | null;
      };
    };
    const fullName = (data.personal?.full_name ?? data.personal?.fullName)?.trim();
    if (!fullName) return null;
    const profilePictureUrl = (
      data.personal?.profile_picture_url ?? data.personal?.profilePictureUrl
    )?.trim();
    return {
      fullName,
      website: data.personal?.website?.trim() || undefined,
      profilePictureUrl: profilePictureUrl || undefined,
    };
  } catch {
    return null;
  } finally {
    window.clearTimeout(timeoutId);
  }
}
