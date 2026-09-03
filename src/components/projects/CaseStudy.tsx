import { CaseStudySection } from "@/components/projects/CaseStudySection";
import { ProjectHero } from "@/components/projects/ProjectHero";
import { ProjectImpact } from "@/components/projects/ProjectImpact";
import { ProjectNavigation } from "@/components/projects/ProjectNavigation";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { Container } from "@/components/ui/Container";
import type { Project } from "@/types/project";

type CaseStudyProps = {
  project: Project;
  next?: Project;
};

export function CaseStudy({ project, next }: CaseStudyProps) {
  return (
    <article>
      <ProjectHero project={project} />
      <CaseStudySection eyebrow="The challenge" title="Context">
        <p>{project.challenge}</p>
      </CaseStudySection>
      <CaseStudySection eyebrow="My role" title="Contribution">
        <p>{project.role}.</p>
        {project.organisation ? <p className="mt-4">{project.organisation}</p> : null}
      </CaseStudySection>
      <CaseStudySection eyebrow="How I approached it" title="Approach">
        <p>{project.approach}</p>
      </CaseStudySection>
      <CaseStudySection eyebrow="Building the visual system" title="Design">
        <p>{project.design}</p>
      </CaseStudySection>
      {project.gallery.length > 0 ? (
        <section className="py-6">
          <Container className="grid gap-8 sm:grid-cols-2">
            {project.gallery.map((image) => (
              <figure key={image.src} className="space-y-3">
                <ProjectVisual
                  image={image}
                  fit="contain"
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="w-full"
                />
                {image.caption ? (
                  <figcaption className="t-small text-muted">{image.caption}</figcaption>
                ) : null}
              </figure>
            ))}
          </Container>
        </section>
      ) : null}
      <CaseStudySection eyebrow="From screen to reality" title="Execution">
        <p>{project.execution}</p>
      </CaseStudySection>
      <ProjectImpact items={project.impact} />
      <CaseStudySection eyebrow="What I learned" title="Reflection">
        <p>{project.reflection}</p>
      </CaseStudySection>
      <ProjectNavigation next={next} />
    </article>
  );
}
