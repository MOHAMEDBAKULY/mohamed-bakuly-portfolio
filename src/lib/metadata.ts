import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import type { Project } from "@/types/project";

const defaultTitle = `${siteConfig.name} — ${siteConfig.title}`;
const defaultDescription =
  "Mohamed Bakuly is a Nairobi-based graphic, brand and UX/UI designer and AI community builder creating identities, digital experiences and communities at the intersection of design, technology and human behaviour.";

export function absoluteUrl(path = "/") {
  const base = siteConfig.url.replace(/\/$/, "");
  if (path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function createMetadata({
  title,
  description,
  path = "/",
  image,
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
}): Metadata {
  const pageTitle = title ? `${title} — ${siteConfig.name}` : defaultTitle;
  const pageDescription = description ?? defaultDescription;
  const url = absoluteUrl(path);
  const ogImage = image ?? "/og.png";

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url,
      siteName: siteConfig.name,
      locale: "en_KE",
      type: "website",
      images: [{ url: ogImage, width: 1200, height: 630, alt: pageTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [ogImage],
    },
  };
}

export function projectMetadata(project: Project): Metadata {
  return createMetadata({
    title: project.title,
    description: project.description,
    path: `/work/${project.slug}`,
    image: project.hero.src,
  });
}

export const homeMetadata = createMetadata({
  title: defaultTitle,
  description: defaultDescription,
  path: "/",
});
