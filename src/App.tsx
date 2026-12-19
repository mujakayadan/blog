import { useEffect, useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import {
  BrowserRouter,
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useParams,
} from "react-router-dom";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { logo } from "./assets";
import { PaperReader } from "./components/PaperReader";
import { PublicationsIndex } from "./components/PublicationsIndex";
import { SharedChat } from "./components/SharedChat";
import { importedPapers } from "./generated/papers";
import { chatbotPost } from "./posts/chatbot";
import { trackActivity } from "./services/activityLogger";
import {
  fetchPopularArticles,
  fetchYarbaProfile,
  type PopularArticleItem,
  type YarbaProfile,
} from "./services/yarbaService";
import type { PublicationEntry } from "./types/content";

type CategoryFilter = "all" | "paper" | "engineering";
type SortMode = "popular" | "latest";

const allPublications: PublicationEntry[] = [...importedPapers, chatbotPost];

const PublicationCard = ({
  entry,
  stats,
}: {
  entry: PublicationEntry;
  stats?: PopularArticleItem;
}) => {
  const variant = entry.variants[entry.defaultLang] ?? entry.variants.en ?? entry.variants.tr;

  if (!variant) return null;

  const hasBilingual = Boolean(entry.variants.en && entry.variants.tr);
  const detailPath = entry.kind === "paper" ? `/papers/${entry.slug}` : `/posts/${entry.slug}`;

  return (
    <article className="bg-white border border-[#E5E3DC] rounded-xl p-6 sm:p-8 hover:border-[#141413]/40 transition-colors">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C5C58] mb-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-[#FAF9F6] border border-[#E5E3DC] font-medium text-[#141413]">
            {entry.kind === "paper" ? "Paper" : "Engineering"}
          </span>
          {entry.revision && (
            <span className="px-2 py-0.5 rounded-full bg-[#FAF9F6] border border-[#E5E3DC]">
              {entry.revision}
            </span>
          )}
          <span>{entry.date}</span>
          <span aria-hidden="true">·</span>
          <span>{variant.readingTimeMinutes} min read</span>
          {stats && stats.views > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span>{stats.views} views</span>
            </>
          )}
        </div>

        {hasBilingual && (
          <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#FAF9F6] border border-[#E5E3DC] text-[#141413]">
            EN / TR
          </span>
        )}
      </div>

      <h2 className="font-serif text-2xl sm:text-[1.7rem] font-semibold text-[#141413] leading-snug">
        <Link to={detailPath} className="hover:text-[#1D4ED8] transition-colors">
          {variant.title}
        </Link>
      </h2>

      {variant.subtitle && (
        <p className="mt-1.5 font-serif text-base text-[#5C5C58]">{variant.subtitle}</p>
      )}

      <div className="mt-3 text-sm sm:text-[0.95rem] text-[#5C5C58] leading-relaxed line-clamp-3">
        <ReactMarkdown
          remarkPlugins={[remarkGfm, remarkMath]}
          rehypePlugins={[rehypeKatex]}
          components={{ p: ({ children }) => <span>{children}</span> }}
        >
          {variant.abstract}
        </ReactMarkdown>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {entry.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs font-mono px-2 py-0.5 rounded bg-[#F2F0E8] text-[#5C5C58]"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-5 pt-4 border-t border-[#E5E3DC] flex flex-wrap items-center justify-between gap-3">
        <Link
          to={detailPath}
          className="text-sm font-medium text-[#1D4ED8] hover:text-[#1e40af] transition-colors"
        >
          {entry.kind === "paper" ? "Read paper →" : "Read article →"}
        </Link>

        {variant.pdfUrl && (
          <a
            href={variant.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono px-2.5 py-1 rounded border border-[#E5E3DC] text-[#141413] hover:border-[#141413] transition-colors"
          >
            PDF
          </a>
        )}
      </div>
    </article>
  );
};

const HomeView = ({
  popularMap,
  authorName,
}: {
  popularMap: Map<string, PopularArticleItem>;
  authorName: string;
}) => {
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const [sortBy, setSortBy] = useState<SortMode>("popular");
  const [mobileIndexOpen, setMobileIndexOpen] = useState(false);

  const sortedPublications = useMemo(() => {
    if (sortBy !== "popular" || popularMap.size === 0) {
      return allPublications;
    }
    return [...allPublications].sort((a, b) => {
      const aStats = popularMap.get(a.slug);
      const bStats = popularMap.get(b.slug);
      const scoreDiff = (bStats?.score ?? 0) - (aStats?.score ?? 0);
      if (scoreDiff !== 0) return scoreDiff;
      return (bStats?.views ?? 0) - (aStats?.views ?? 0);
    });
  }, [popularMap, sortBy]);

  const filtered = sortedPublications.filter((entry) =>
    filter === "all" ? true : entry.kind === filter,
  );

  return (
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 xl:px-8 pt-10 pb-20">
      <div className="xl:grid xl:grid-cols-[260px_minmax(0,1fr)] xl:gap-10 items-start">
        <aside
          aria-label="Publications index"
          className="hidden xl:block sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-3"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5C58] mb-3">
            Publications
          </p>
          <nav aria-label="Publications">
            <PublicationsIndex publications={allPublications} />
          </nav>
        </aside>

        <div className="min-w-0 max-w-5xl">
          <header className="pb-8 border-b border-[#E5E3DC]">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#1D4ED8] mb-2">
              Research &amp; Engineering Journal
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141413] tracking-tight">
              Papers, Systems &amp; Technical Notes
            </h1>
            <p className="mt-3 text-base text-[#5C5C58] max-w-2xl leading-relaxed">
              Working papers, empirical benchmarks, and engineering write-ups by {authorName}.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <fieldset
                  aria-label="Filter publications"
                  className="inline-flex flex-wrap gap-2 border-0 p-0 m-0"
                >
                  {(
                    [
                      { id: "all", label: "All" },
                      { id: "paper", label: "Papers" },
                      { id: "engineering", label: "Engineering" },
                    ] as const
                  ).map((tab) => {
                    const active = filter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setFilter(tab.id)}
                        className={`px-3.5 py-1.5 text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                          active
                            ? "bg-[#141413] text-[#FAF9F6] border-[#141413]"
                            : "bg-white text-[#5C5C58] border-[#E5E3DC] hover:text-[#141413]"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </fieldset>

                <fieldset
                  aria-label="Sort publications"
                  className="inline-flex rounded-lg border border-[#E5E3DC] bg-white p-0.5 m-0"
                >
                  {(
                    [
                      { id: "popular", label: "Most Engaged" },
                      { id: "latest", label: "Latest" },
                    ] as const
                  ).map((option) => {
                    const active = sortBy === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSortBy(option.id)}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                          active
                            ? "bg-[#141413] text-[#FAF9F6]"
                            : "text-[#5C5C58] hover:text-[#141413]"
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </fieldset>
              </div>

              <button
                type="button"
                aria-expanded={mobileIndexOpen}
                onClick={() => setMobileIndexOpen((open) => !open)}
                className="xl:hidden px-3 py-1.5 text-xs font-medium rounded-lg border border-[#E5E3DC] bg-white text-[#141413] hover:border-[#141413] transition-colors cursor-pointer"
              >
                Index
              </button>
            </div>

            {mobileIndexOpen && (
              <nav
                aria-label="Mobile publications index"
                className="xl:hidden mt-4 p-4 rounded-xl border border-[#E5E3DC] bg-white"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5C58] mb-3">
                  Publications
                </p>
                <PublicationsIndex
                  publications={allPublications}
                  onNavigate={() => setMobileIndexOpen(false)}
                />
              </nav>
            )}
          </header>

          <section className="mt-8 space-y-6" aria-label="Publications">
            {filtered.map((entry) => (
              <PublicationCard
                key={entry.slug}
                entry={entry}
                stats={popularMap.get(entry.slug)}
              />
            ))}
          </section>
        </div>
      </div>
    </div>
  );
};

const DetailRoute = ({ kind }: { kind: "paper" | "engineering" }) => {
  const { slug } = useParams<{ slug: string }>();
  const entry = allPublications.find((item) => item.slug === slug && item.kind === kind);

  if (!entry) {
    return <Navigate to="/" replace />;
  }

  return <PaperReader key={entry.slug} entry={entry} publications={allPublications} />;
};

export function AppContent() {
  const { pathname } = useLocation();
  const [popularItems, setPopularItems] = useState<PopularArticleItem[]>([]);
  const [yarbaProfile, setYarbaProfile] = useState<YarbaProfile | null>(null);

  useEffect(() => {
    trackActivity({ event: "page_view", path: pathname });
  }, [pathname]);

  useEffect(() => {
    const controller = new AbortController();
    void fetchPopularArticles({ days: 30, site: "blog", signal: controller.signal }).then(
      setPopularItems,
    );
    void fetchYarbaProfile(controller.signal).then(setYarbaProfile);
    return () => controller.abort();
  }, []);

  const popularMap = useMemo(
    () => new Map(popularItems.map((item) => [item.slug, item])),
    [popularItems],
  );
  const authorName = yarbaProfile?.fullName ?? "Muja Kayadan";
  const portfolioUrl = yarbaProfile?.website ?? "https://mujakayadan.com";
  const avatarSrc = yarbaProfile?.profilePictureUrl ?? logo;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#141413]">
      <header className="sticky top-0 z-30 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[#E5E3DC]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src={avatarSrc}
              alt={authorName}
              className="w-8 h-8 object-contain rounded-full"
            />
            <div className="flex items-baseline gap-2.5">
              <span className="font-serif text-lg font-semibold text-[#141413] group-hover:text-[#1D4ED8] transition-colors">
                {authorName}
              </span>
              <span className="hidden sm:inline text-xs text-[#5C5C58]">
                Research &amp; Engineering
              </span>
            </div>
          </Link>

          <nav aria-label="Primary navigation" className="flex items-center gap-5 text-sm">
            <a
              href={portfolioUrl}
              className="text-[#5C5C58] hover:text-[#141413] transition-colors"
            >
              Portfolio
            </a>
            <a
              href={`${portfolioUrl.replace(/\/$/, "")}/#projects`}
              className="hidden sm:inline text-[#5C5C58] hover:text-[#141413] transition-colors"
            >
              Projects
            </a>
            <a
              href={`${portfolioUrl.replace(/\/$/, "")}/#contact`}
              className="text-[#5C5C58] hover:text-[#141413] transition-colors"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main>
        <Routes>
          <Route
            path="/"
            element={<HomeView popularMap={popularMap} authorName={authorName} />}
          />
          <Route path="/papers/:slug" element={<DetailRoute kind="paper" />} />
          <Route path="/posts/:slug" element={<DetailRoute kind="engineering" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <SharedChat />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
