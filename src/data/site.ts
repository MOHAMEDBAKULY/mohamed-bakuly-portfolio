import type { NavLink, SiteConfig } from "@/types/site";

const PRODUCTION_SITE_URL = "https://mohamed-bakuly-portfolio.vercel.app";
const DEV_SITE_URL = "http://localhost:3000";

function resolveSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/$/, "");

  return process.env.NODE_ENV === "production"
    ? PRODUCTION_SITE_URL
    : DEV_SITE_URL;
}

export const siteConfig: SiteConfig = {
  name: "Mohamed Bakuly",
  fullName: "Mohamed Rashid Khamis Bakuly",
  title: "Graphic, Brand & UX/UI Designer",
  disciplines: [
    "Graphic Designer",
    "Brand Designer",
    "UX/UI Designer",
    "AI Community Builder",
  ],
  positioning:
    "I design identities, experiences and communities at the intersection of creativity, technology and human behaviour.",
  shortPositioning: "Designing brands. Building experiences. Growing communities.",
  location: "Nairobi, Kenya",
  email: "mohamed.bakuly@gmail.com",
  cvHref: "/cv/mohamed-bakuly-cv.pdf",
  url: resolveSiteUrl(),
};

export const primaryNav: NavLink[] = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Lab", href: "/lab" },
];

export const footerNav: NavLink[] = [
  ...primaryNav,
  { label: "Contact", href: "/contact" },
];
