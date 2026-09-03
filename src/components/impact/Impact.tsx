import { impactStats } from "@/data/impact";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImpactStat } from "@/components/impact/ImpactStat";
import { Reveal } from "@/components/ui/Reveal";

export function Impact() {
  return (
    <Section className="border-t border-border">
      <Reveal>
        <SectionHeading title="Design that moves people." className="mb-16" />
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {impactStats.map((stat) => (
            <ImpactStat key={stat.context} stat={stat} />
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
