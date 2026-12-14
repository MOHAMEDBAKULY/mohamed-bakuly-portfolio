import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn, formatList } from "@/lib/utils";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { Reveal } from "@/components/ui/Reveal";
import type { Project } from "@/types/project";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, "0");
  const services = project.services?.slice(0, 3) ?? [];
  const summary = project.summary?.trim();

  return (
    <Reveal as="article">
      <Link
        href={`/work/${project.slug}`}
        className={cn(
          "group block rounded-[var(--radius-sm)] outline-none",
          "transition-transform duration-150 ease-[var(--ease)] active:scale-[0.97]",
          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus)]",
          "motion-reduce:transition-none motion-reduce:active:scale-100",
        )}
      >
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <p className="t-label text-muted">{number}</p>
          {project.year ? <p className="t-label text-muted">{project.year}</p> : null}
        </div>
        <ProjectVisual
          image={project.thumbnail}
          className={cn(
            "w-full",
            project.thumbnail.fit === "contain" ? undefined : "aspect-[16/10]",
          )}
        />
        <div className="mt-6 grid gap-4 md:grid-cols-12 md:items-end">
          <div className="min-w-0 md:col-span-7">
            <h3 className="t-h2 break-words hyphens-auto text-balance uppercase tracking-tight">
              {project.title}
            </h3>
            {services.length > 0 ? (
              <p className="t-small mt-3 text-muted">{formatList(services)}</p>
            ) : null}
          </div>
          <div className="min-w-0 md:col-span-5">
            {summary ? (
              <p className="line-clamp-3 max-w-sm text-balance text-muted">{summary}</p>
            ) : null}
            <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
              View project
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 ease-[var(--ease)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
              />
            </p>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
