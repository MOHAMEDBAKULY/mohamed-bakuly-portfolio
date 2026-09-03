import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import type { Project } from "@/types/project";

type ProjectNavigationProps = {
  next?: Project;
};

export function ProjectNavigation({ next }: ProjectNavigationProps) {
  if (!next) return null;

  return (
    <section className="border-t border-border py-16 md:py-20">
      <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="t-label text-muted">Next project</p>
          <p className="t-h2 mt-3 uppercase">{next.title}</p>
        </div>
        <ArrowLink href={`/work/${next.slug}`}>Continue</ArrowLink>
      </Container>
    </section>
  );
}
