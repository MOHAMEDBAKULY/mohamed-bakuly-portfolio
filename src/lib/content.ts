import { journalNotes } from "@/data/journal";
import { projects } from "@/data/projects";
import type { Project } from "@/types/project";

export function getProjects(): Project[] {
  return [...projects].sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(): Project[] {
  return getProjects().filter((project) => project.featured);
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}

export function getAdjacentProjects(slug: string): {
  previous?: Project;
  next?: Project;
} {
  const list = getProjects();
  const index = list.findIndex((project) => project.slug === slug);
  if (index === -1) return {};
  return {
    previous: list[index - 1],
    next: list[index + 1] ?? list[0],
  };
}

export function getJournalNote(slug: string) {
  return journalNotes.find((note) => note.slug === slug);
}
