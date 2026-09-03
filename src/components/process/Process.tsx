import { processSteps } from "@/data/process";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ProcessStep } from "@/components/process/ProcessStep";

export function Process() {
  return (
    <Section className="border-t border-border">
      <Reveal>
        <p className="t-label mb-6 text-muted">Process</p>
        <h2 className="t-h1 mb-16 max-w-2xl">Think → Design → Build → Grow</h2>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <ProcessStep key={step.number} {...step} />
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
