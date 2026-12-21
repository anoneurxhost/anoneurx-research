import { useLocation, matchPath } from "react-router-dom";
import SEO from "./SEO";
import detailedResearchData from "@/data/detailedResearchData.json";
import jsonResearchPapers from "@/data/researchPapers.json";
import { shortIdSlug } from "@/lib/utils";
import { canonicalUrl } from "@/lib/site";

/**
 * Site-wide SEO injector. Mounted once in PublicLayout, it looks up the current
 * pathname in the map below and injects a unique <SEO /> with title,
 * description, canonical, OG, Twitter and JSON-LD for that route.
 *
 * Pages that already render their own <SEO /> component simply override this
 * via react-helmet-async's dedupe on <title> / <meta name|property>.
 */

type Entry = {
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
  jsonLd?: object | object[];
  /** Overrides the canonical/og:url path (used by /share/* aliases). */
  canonicalPath?: string;
  noindex?: boolean;
};

/** Research paper metadata used to build unique /read and /share head tags. */
type PaperMeta = {
  slug: string;
  title: string;
  abstract: string;
  authors: string[];
  category?: string;
  date?: string;
  journal?: string;
  doi?: string;
};

const allPapers: PaperMeta[] = [
  ...((detailedResearchData as any).papers || []),
  ...((jsonResearchPapers as any[]) || []),
].map((p: any) => ({
  slug: String(p.paperId || shortIdSlug(p.id)).toLowerCase(),
  title: String(p.title || ""),
  abstract: String(p.abstract || ""),
  authors: Array.isArray(p.authors) ? p.authors : [],
  category: p.category,
  date: p.date || p.publishDate,
  journal: p.journal,
  doi: p.doi,
  id: String(p.id ?? ""),
})) as PaperMeta[];

const findPaper = (id?: string): PaperMeta | undefined => {
  if (!id) return undefined;
  const key = id.trim().toLowerCase();
  return (
    allPapers.find((p) => p.slug === key) ||
    allPapers.find((p) => String((p as any).id).toLowerCase() === key)
  );
};

const clamp = (s: string, n = 155) =>
  s.length <= n ? s : `${s.slice(0, n - 1).trimEnd()}…`;

const paperEntry = (id: string | undefined, canonicalPath: string): Entry => {
  const paper = findPaper(id);
  const readPath = paper ? `/read/${paper.slug}` : canonicalPath;
  if (!paper) {
    return {
      title: `Research Paper — ${id ?? ""}`.trim(),
      description:
        "Read this paper from Anoneurx Research — abstract, methodology, results and references.",
      type: "article",
      canonicalPath,
      jsonLd: [
        ARTICLE(String(id), readPath),
        BREADCRUMB([{ name: "Research", item: "/research" }, { name: "Read", item: readPath }]),
      ],
    };
  }
  const authors = paper.authors.slice(0, 3).join(", ");
  return {
    title: paper.title,
    description: clamp(paper.abstract || `${paper.title} — Anoneurx Research paper by ${authors}.`),
    type: "article",
    canonicalPath: readPath,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "ScholarlyArticle",
        headline: paper.title,
        abstract: clamp(paper.abstract, 400),
        url: canonicalUrl(readPath),
        datePublished: paper.date,
        author: paper.authors.map((a) => ({ "@type": "Person", name: a })),
        publisher: { "@type": "Organization", name: "Anoneurx", url: SITE },
        isPartOf: paper.journal ? { "@type": "Periodical", name: paper.journal } : undefined,
        identifier: paper.doi,
      },
      BREADCRUMB([
        { name: "Research", item: "/research" },
        { name: paper.title, item: readPath },
      ]),
    ],
  };
};


const SITE = "https://anoneurx.com";

const BREADCRUMB = (items: { name: string; item: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: canonicalUrl(it.item),
  })),
});

const ARTICLE = (id: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": "ScholarlyArticle",
  headline: `Anoneurx Research Paper ${id}`,
  url: canonicalUrl(path),
  publisher: { "@type": "Organization", name: "Anoneurx", url: SITE },
});

// Exact-path map. For dynamic routes we fall back to pattern matching below.
const map: Record<string, Entry> = {
  "/research": {
    title: "Anoneurx Research",
    description: "Applied research from Anoneurx across AI, systems, distributed compute and security.",
  },
  "/view-in-journal": { title: "Research Journal — Anoneurx", description: "Browse published Anoneurx research papers in journal format." },
  "/strategic-kpis": { title: "Strategic KPIs — Anoneurx", description: "Anoneurx research strategy, milestones and KPIs." },
  "/auth": { title: "Sign in — Anoneurx", description: "Sign in to Anoneurx." },
  "/login": { title: "Log in — Anoneurx", description: "Log in to Anoneurx." },
  "/signup": { title: "Create your Anoneurx account", description: "Create a free Anoneurx account." },
};

// Pattern-based fallbacks for dynamic routes
const patterns: { pattern: string; build: (params: Record<string, string | undefined>) => Entry }[] = [
  { pattern: "/read/:id", build: (p) => paperEntry(p.id, `/read/${p.id}`) },
  { pattern: "/read-paper/:id", build: (p) => paperEntry(p.id, `/read/${p.id}`) },
  { pattern: "/research/read/:id", build: (p) => paperEntry(p.id, `/read/${p.id}`) },
  { pattern: "/share/paper/:id", build: (p) => paperEntry(p.id, `/share/paper/${p.id}`) },
  { pattern: "/share/read/:id", build: (p) => paperEntry(p.id, `/share/read/${p.id}`) },
  { pattern: "/share/:paperId", build: (p) => paperEntry(p.paperId, `/share/${p.paperId}`) },
];

const NOINDEX_PREFIXES = ["/auth", "/login", "/signup", "/dashboard", "/checkout/thanks", "/blacklink/auth", "/blacklink/dashboard", "/share/"];
const isNoindexPath = (p: string) => NOINDEX_PREFIXES.some((x) => p === x || p.startsWith(x));

const RouteSEO = () => {
  const { pathname } = useLocation();
  const noindex = isNoindexPath(pathname);

  const exact = map[pathname];
  if (exact) {
    return <SEO title={exact.title} description={exact.description} path={pathname} image={exact.image} type={exact.type} jsonLd={exact.jsonLd} noindex={noindex || exact.noindex} />;
  }

  for (const p of patterns) {
    const match = matchPath(p.pattern, pathname);
    if (match) {
      const entry = p.build(match.params as Record<string, string | undefined>);
      return <SEO title={entry.title} description={entry.description} path={entry.canonicalPath ?? pathname} image={entry.image} type={entry.type} jsonLd={entry.jsonLd} noindex={noindex || entry.noindex} />;

    }
  }

  // Fallback — still unique per pathname
  return <SEO title={undefined} description={undefined} path={pathname} noindex={noindex} />;
};

export default RouteSEO;