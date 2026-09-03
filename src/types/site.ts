export type SocialLink = {
  id: string;
  label: string;
  href: string;
  handle?: string;
};

export type NavLink = {
  label: string;
  href: string;
};

export type SiteConfig = {
  name: string;
  fullName: string;
  title: string;
  disciplines: string[];
  positioning: string;
  shortPositioning: string;
  location: string;
  email: string;
  cvHref: string;
  url: string;
};
