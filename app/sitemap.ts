import type { MetadataRoute } from "next";
import { site, features } from "@/data/site";
import { publishedArticles } from "@/data/articles";
import { publishedParentArticles } from "@/data/parentArticles";

/**
 * updated: מתי התוכן של העמוד השתנה באמת. מעדכנים ידנית כשמשנים עמוד.
 * לא משתמשים בזמן הבנייה, כי אז כל עדכון באתר נראה לגוגל כאילו כל העמודים השתנו.
 */
const allRoutes = [
  { path: "/", priority: 1, updated: "2026-12-21" },
  { path: "/parents", priority: 0.9, updated: "2026-12-21" },
  { path: "/personal-coaching", priority: 0.8, updated: "2026-12-21" },
  { path: "/articles", priority: 0.8, updated: "2026-12-21" },
  { path: "/combine", priority: 0.95, updated: "2026-11-24" },
  { path: "/free-week", priority: 0.95, updated: "2026-12-15" },
  { path: "/centers", priority: 0.9, updated: "2026-12-21" },
  { path: "/join", priority: 0.9, updated: "2026-12-21" },
  { path: "/schools", priority: 0.8, updated: "2026-12-21" },
  { path: "/schools/articles", priority: 0.75, updated: "2026-12-21" },
  { path: "/clubs", priority: 0.7, updated: "2026-11-24" },
  { path: "/clubs/contact", priority: 0.6, updated: "2026-11-24" },
  { path: "/about", priority: 0.6, updated: "2026-12-21" },
  { path: "/privacy", priority: 0.2, updated: "2026-12-15" },
];

const routes = allRoutes.filter(
  (r) =>
    (features.clubs || !r.path.startsWith("/clubs")) &&
    (features.combine || r.path !== "/combine"),
);

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = routes.map((r) => ({
    url: `${site.url}${r.path === "/" ? "" : r.path}`,
    lastModified: new Date(r.updated),
    changeFrequency: "monthly",
    priority: r.priority,
  }));

  const articleRoutes: MetadataRoute.Sitemap = publishedArticles.map((a) => ({
    url: `${site.url}/schools/articles/${a.slug}`,
    lastModified: new Date(a.updated ?? a.date),
    changeFrequency: "yearly",
    priority: 0.65,
  }));

  const parentArticleRoutes: MetadataRoute.Sitemap = publishedParentArticles.map((a) => ({
    url: `${site.url}/articles/${a.slug}`,
    lastModified: new Date(a.updated ?? a.date),
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...articleRoutes, ...parentArticleRoutes];
}
