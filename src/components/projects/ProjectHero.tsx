import { cn, formatList } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import type { Project } from "@/types/project";

type ProjectHeroProps = {
  project: Project;
};

export function ProjectHero({ project }: ProjectHeroProps) {
  return (
    <header className="pb-16 pt-12 md:pb-24 md:pt-16">
      <Container>
        <p className="t-label text-muted">{project.year ?? "Selected work"}</p>
        <h1 className="t-h1 mt-4 uppercase">{project.title}</h1>
        <p className="t-serif mt-6 max-w-2xl text-2xl leading-snug md:text-3xl">
          {project.description}
        </p>
        <dl className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Meta label="Role" value={project.role} />
          <Meta label="Services" value={formatList(project.services)} />
          {project.organisation ? <Meta label="Organisation" value={project.organisation} /> : null}
          {project.location ? <Meta label="Location" value={project.location} /> : null}
        </dl>
        <ProjectVisual
          image={project.hero}
          priority
          className={cn(
            "mt-12 w-full",
            project.hero.fit === "contain" ? undefined : "aspect-[16/9]",
          )}
        />
      </Container>
    </header>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="t-label text-muted">{label}</dt>
      <dd className="mt-2">{value}</dd>
    </div>
  );
}
