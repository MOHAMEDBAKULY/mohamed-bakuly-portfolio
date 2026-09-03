import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function Community() {
  return (
    <Section className="border-t border-border">
      <Reveal>
        <div className="grid gap-12 lg:grid-cols-12">
          <h2 className="t-h1 max-w-2xl text-balance lg:col-span-7">
            More than making things. I help people make things happen.
          </h2>
          <div className="space-y-8 lg:col-span-5">
            <div>
              <p className="t-h3">AWS User Groups Pwani</p>
              <p className="t-small mt-2 text-muted">Design Lead · Social Media Manager</p>
              <ArrowLink href="/work/aws-pwani" className="mt-3">
                View case study
              </ArrowLink>
            </div>
            <div>
              <p className="t-h3">PyCon Africa 2026</p>
              <p className="t-small mt-2 text-muted">Communications & Design Team Lead</p>
              <ArrowLink href="/work/pycon-africa" className="mt-3">
                View case study
              </ArrowLink>
            </div>
            <p className="text-muted">
              I&apos;ve helped build technology communities through visual communication,
              campaigns, events and creative leadership.
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
