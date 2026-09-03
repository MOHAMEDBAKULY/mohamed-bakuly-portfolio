export type LabExperiment = {
  id: string;
  number: string;
  title: string;
  tags: string[];
};

export const labIntro = "Experiments, ideas and things I'm learning.";

export const labCategories = [
  "Design",
  "Typography",
  "AI",
  "Frontend",
  "Motion",
  "Illustration",
  "UX",
  "Creative Coding",
] as const;

export const labExperiments: LabExperiment[] = [
  {
    id: "generative-type",
    number: "014",
    title: "Generative Typography",
    tags: ["AI", "Type", "Motion"],
  },
  {
    id: "behavioural-ui",
    number: "011",
    title: "Behavioural UI sketches",
    tags: ["UX", "Psychology"],
  },
  {
    id: "community-systems",
    number: "009",
    title: "Community brand systems",
    tags: ["Design", "Campaign"],
  },
  {
    id: "ai-moodboards",
    number: "007",
    title: "AI as a moodboard, not a finish",
    tags: ["AI", "Art direction"],
  },
];
