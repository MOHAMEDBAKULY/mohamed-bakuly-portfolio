export type ProjectImpact = {
  value: string;
  context: string;
  change?: string;
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  fit?: "cover" | "contain";
};

export type Project = {
  slug: string;
  title: string;
  year?: string;
  category: string;
  role: string;
  organisation?: string;
  location?: string;
  description: string;
  summary: string;
  services: string[];
  tools: string[];
  featured: boolean;
  order: number;
  hero: ProjectImage;
  thumbnail: ProjectImage;
  gallery: ProjectImage[];
  challenge: string;
  approach: string;
  design: string;
  execution: string;
  impact: ProjectImpact[];
  reflection: string;
  externalLinks: ProjectLink[];
};
