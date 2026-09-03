import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function AboutPreview() {
  return (
    <Section className="border-t border-border">
      <Reveal>
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 className="t-h1 max-w-xl lg:col-span-6">Designer. Builder. Student of people.</h2>
          <div className="max-w-xl space-y-6 text-muted lg:col-span-6">
            <p>
              I&apos;m Mohamed Bakuly, a multidisciplinary designer and community builder based in
              Nairobi, Kenya.
            </p>
            <p>
              My work spans graphic design, brand identity, UX/UI, digital experiences and
              community building.
            </p>
            <p>
              My background in Information Technology gives me a technical foundation, while
              studying Psychology at the University of Nairobi has deepened my interest in people
              — how we think, behave and interact with technology.
            </p>
            <ArrowLink href="/about">More about Mohamed</ArrowLink>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
