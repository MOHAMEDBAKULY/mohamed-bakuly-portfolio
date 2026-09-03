import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function Introduction() {
  return (
    <Section className="border-t border-border">
      <Reveal>
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 className="t-h1 max-w-xl text-balance lg:col-span-6">
            Design is where I start. Curiosity is where I go.
          </h2>
          <div className="t-body max-w-xl space-y-6 text-muted lg:col-span-6 lg:pt-3">
            <p>
              I work across brand identity, digital experiences, product design and community
              building — bringing together visual thinking, technology and an understanding of
              people.
            </p>
            <p>
              Currently studying Psychology at the University of Nairobi, I&apos;m particularly
              interested in how people interact with technology and how understanding behaviour
              can lead to better experiences.
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
