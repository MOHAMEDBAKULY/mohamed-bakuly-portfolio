import { aiTools } from "@/data/capabilities";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function AiSection() {
  return (
    <Section className="border-t border-border">
      <Reveal>
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 className="t-h1 max-w-xl text-balance lg:col-span-6">
            Designing with AI, not around it.
          </h2>
          <div className="max-w-xl lg:col-span-6">
            <p className="text-muted">
              AI has become part of my creative workflow — from visual exploration and ideation to
              accelerating production and experimentation.
            </p>
            <p className="mt-6 text-sm font-medium tracking-wide">Creative leverage.</p>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-muted">
              {aiTools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
