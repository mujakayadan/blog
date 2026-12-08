import { useMemo } from "react";
import { Link } from "react-router-dom";
import type { PublicationEntry } from "../types/content";

export const getDetailPath = (item: PublicationEntry): string =>
  item.kind === "paper" ? `/papers/${item.slug}` : `/posts/${item.slug}`;

export const getEntryTitle = (
  item: PublicationEntry,
  preferredLang: "en" | "tr" = item.defaultLang,
): string => {
  const variant =
    item.variants[preferredLang] ??
    item.variants[item.defaultLang] ??
    item.variants.en ??
    item.variants.tr;
  return variant?.title ?? item.slug;
};

interface PublicationsIndexProps {
  publications: PublicationEntry[];
  activeSlug?: string;
  preferredLang?: "en" | "tr";
  onNavigate?: () => void;
}

/** Shared grouped list of papers and engineering posts for the editorial left index. */
export const PublicationsIndex = ({
  publications,
  activeSlug,
  preferredLang,
  onNavigate,
}: PublicationsIndexProps) => {
  const groups = useMemo(() => {
    const papers = publications.filter((item) => item.kind === "paper");
    const engineering = publications.filter((item) => item.kind === "engineering");
    return [
      { label: "Papers", items: papers },
      { label: "Engineering", items: engineering },
    ].filter((group) => group.items.length > 0);
  }, [publications]);

  if (groups.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      {groups.map((group) => (
        <div key={group.label}>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5C5C58] mb-2">
            {group.label}
          </p>
          <ul className="space-y-1.5 list-none pl-0 m-0">
            {group.items.map((item) => {
              const isActive = activeSlug !== undefined && item.slug === activeSlug;
              const itemTitle = getEntryTitle(item, preferredLang);
              return (
                <li key={item.slug}>
                  <Link
                    to={getDetailPath(item)}
                    title={itemTitle}
                    aria-current={isActive ? "page" : undefined}
                    onClick={onNavigate}
                    className={`block transition-colors ${
                      isActive
                        ? "text-[#1D4ED8] font-semibold border-l-2 border-[#1D4ED8] pl-2.5"
                        : "text-[#5C5C58] hover:text-[#141413] border-l-2 border-transparent pl-2.5"
                    }`}
                  >
                    <span className="block text-[13px] leading-snug line-clamp-2">{itemTitle}</span>
                    <span className="block text-[11px] text-[#5C5C58] mt-0.5 font-normal">
                      {item.date}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
};
