import { certifications, education, experience } from "@/data/experience";
import { ExperienceList } from "@/components/experience/ExperienceList";
import { Section } from "@/components/ui/Section";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Experience",
  description:
    "Roles across community design, brand consultancy, product and technology — plus education and certifications.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <>
      <Section className="pt-16 md:pt-24">
        <p className="t-label text-muted">Experience</p>
        <h1 className="t-h1 mt-5 max-w-3xl">Roles, rooms and the work between them.</h1>
        <p className="mt-6 max-w-xl text-lg text-muted">
          Design leadership, community building, brand consultancy and a technical foundation.
          Expand a role for context.
        </p>
        <div className="mt-16">
          <ExperienceList items={experience} />
        </div>
      </Section>

      <Section className="border-t border-border">
        <h2 className="t-h2 mb-10">Education</h2>
        <div className="grid gap-8 md:grid-cols-2">
          {education.map((item) => (
            <div key={item.programme} className="border-t border-border pt-6">
              <p className="t-label text-muted">{item.period}</p>
              <p className="t-h3 mt-3">{item.institution}</p>
              <p className="mt-2 text-muted">{item.programme}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="border-t border-border">
        <h2 className="t-h2 mb-10">Certifications</h2>
        <ul className="divide-y divide-border border-y border-border">
          {certifications.map((item) => (
            <li key={item.name} className="flex flex-col gap-1 py-5 md:flex-row md:justify-between">
              <span>{item.name}</span>
              <span className="text-muted">{item.issuer}</span>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
