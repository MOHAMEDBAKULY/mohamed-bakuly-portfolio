export type ExperienceItem = {
  id: string;
  period: string;
  organisation: string;
  role: string;
  summary: string;
  href?: string;
};

export type EducationItem = {
  period: string;
  institution: string;
  programme: string;
};

export type CertificationItem = {
  name: string;
  issuer: string;
};
