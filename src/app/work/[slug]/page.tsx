import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/projects/CaseStudy";
import { ProjectViewTracker } from "@/components/projects/ProjectViewTracker";
import { getAdjacentProjects, getProject, getProjectSlugs } from "@/lib/content";
import { projectMetadata } from "@/lib/metadata";

type WorkParams = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: WorkParams) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return projectMetadata(project);
}

export default async function ProjectPage({ params }: WorkParams) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { next } = getAdjacentProjects(slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    creator: {
      "@type": "Person",
      name: "Mohamed Rashid Khamis Bakuly",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectViewTracker slug={project.slug} />
      <CaseStudy project={project} next={next} />
    </>
  );
}
