import { labCategories, labExperiments, labIntro } from "@/data/lab";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Section } from "@/components/ui/Section";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Lab",
  description: "Experiments, ideas and things Mohamed Bakuly is learning across design, type, AI and frontend.",
  path: "/lab",
});

export default function LabPage() {
  return (
    <Section className="pt-16 md:pt-24">
      <p className="t-label text-muted">Lab</p>
      <h1 className="t-h1 mt-5">Lab</h1>
      <p className="t-serif mt-6 max-w-xl text-2xl">{labIntro}</p>
      <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-muted">
        {labCategories.map((item) => (
          <li key={item} className="t-small">
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {labExperiments.map((item) => (
          <article key={item.id} className="border border-border p-8">
            <p className="t-label text-muted">Experiment {item.number}</p>
            <h2 className="t-h3 mt-4">{item.title}</h2>
            <p className="t-small mt-3 text-muted">{item.tags.join(" × ")}</p>
            <p className="mt-6 text-sm text-muted">Exploration — not a published case study.</p>
          </article>
        ))}
      </div>
      <ArrowLink href="/journal" className="mt-16">
        Thinking out loud
      </ArrowLink>
    </Section>
  );
}
