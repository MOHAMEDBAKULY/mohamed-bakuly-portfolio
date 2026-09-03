import type { CertificationItem, EducationItem, ExperienceItem } from "@/types/experience";

export const experience: ExperienceItem[] = [
  {
    id: "pycon-africa",
    period: "2026 — Present",
    organisation: "PyCon Africa",
    role: "Communications & Design Team Lead",
    summary:
      "Leading communications and design for an international Python community conference — brand, campaign and the materials that gather people.",
    href: "/work/pycon-africa",
  },
  {
    id: "aws-pwani",
    period: "2025 — Present",
    organisation: "AWS User Groups Pwani",
    role: "Design Lead & Social Media Manager",
    summary:
      "Design leadership and social for a growing AWS community on the Kenyan coast, including the visual system for AWS Community Day Kenya — Pwani Edition.",
    href: "/work/aws-pwani",
  },
  {
    id: "shariff-consultancy",
    period: "2026",
    organisation: "Shariff Consultancy",
    role: "Design Lead & Brand Design Consultant",
    summary:
      "Brand and design leadership for Shariff Consultancy, including community growth on TikTok to 970 followers.",
  },
  {
    id: "hiah",
    period: "—",
    organisation: "HIAH AI Healthcare",
    role: "Designer",
    summary: "Design work for an AI healthcare context.",
  },
  {
    id: "space-ya-tech",
    period: "—",
    organisation: "Space Ya Tech",
    role: "Design Intern",
    summary: "Design internship within a technology community.",
  },
  {
    id: "ict-authority",
    period: "—",
    organisation: "ICT Authority",
    role: "ICT Attachment",
    summary: "ICT attachment — a technical foundation alongside the design practice.",
  },
];

export const education: EducationItem[] = [
  {
    period: "2026 — Present",
    institution: "University of Nairobi",
    programme: "BSc Arts in Psychology",
  },
  {
    period: "2023 — 2024",
    institution: "JKUAT",
    programme: "Diploma in Information Technology",
  },
];

export const certifications: CertificationItem[] = [
  { name: "Google UX Design", issuer: "Google" },
  { name: "Google IT Support", issuer: "Google" },
  { name: "Successful Negotiation", issuer: "University of Michigan" },
];
