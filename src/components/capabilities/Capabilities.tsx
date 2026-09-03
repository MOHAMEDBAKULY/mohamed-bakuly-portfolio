import { capabilities } from "@/data/capabilities";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CapabilityItem } from "@/components/capabilities/CapabilityItem";
import { Reveal } from "@/components/ui/Reveal";

export function Capabilities() {
  return (
    <Section className="border-t border-border">
      <Reveal>
        <SectionHeading title="What I bring to the table" className="mb-16" />
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((group) => (
            <CapabilityItem key={group.title} title={group.title} items={group.items} />
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
