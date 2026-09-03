import type { MetadataRoute } from "next";
import { journalNotes } from "@/data/journal";
import { getProjectSlugs } from "@/lib/content";
import { absoluteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/work", "/about", "/experience", "/lab", "/journal", "/contact"];

  return [
    ...staticRoutes.map((path) => ({
      url: absoluteUrl(path || "/"),
      lastModified: new Date(),
    })),
    ...getProjectSlugs().map((slug) => ({
      url: absoluteUrl(`/work/${slug}`),
      lastModified: new Date(),
    })),
    ...journalNotes.map((note) => ({
      url: absoluteUrl(`/journal/${note.slug}`),
      lastModified: new Date(),
    })),
  ];
}
