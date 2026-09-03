import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProjects } from "@/lib/content";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Work",
  description:
    "Selected identities, digital products, campaigns and community experiences by Mohamed Bakuly.",
  path: "/work",
});

export default function WorkPage() {
  const projects = getProjects();

  return (
    <Section className="pt-16 md:pt-24">
      <SectionHeading
        as="h1"
        title="Work"
        description="Identities, digital products, campaigns and community experiences — shown with the thinking behind them."
        className="mb-16 md:mb-20"
      />
      <ProjectGrid projects={projects} />
    </Section>
  );
}
