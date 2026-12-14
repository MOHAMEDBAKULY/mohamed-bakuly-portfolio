import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { getFeaturedProjects } from "@/lib/content";

export function SelectedWork() {
  const projects = getFeaturedProjects();

  return (
    <Section id="selected-work" tabIndex={-1} className="border-t border-border">
      <div className="mb-16 flex flex-col gap-8 md:mb-20 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          title="Selected work"
          description="A selection of identities, digital products, campaigns and community experiences."
        />
        <ArrowLink href="/work">All work</ArrowLink>
      </div>
      <ProjectGrid projects={projects} />
    </Section>
  );
}
