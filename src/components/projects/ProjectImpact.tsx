import { Container } from "@/components/ui/Container";
import type { ProjectImpact as ProjectImpactType } from "@/types/project";

type ProjectImpactProps = {
  items: ProjectImpactType[];
};

export function ProjectImpact({ items }: ProjectImpactProps) {
  if (items.length === 0) return null;

  return (
    <section className="border-t border-border bg-surface-strong py-16 text-on-strong md:py-20">
      <Container>
        <p className="t-label text-on-strong/60">Impact</p>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {items.map((item) => (
            <div key={`${item.value}-${item.context}`}>
              <p className="t-h1">{item.value}</p>
              {item.change ? <p className="mt-2 text-accent">{item.change}</p> : null}
              <p className="t-small mt-3 text-on-strong/65">{item.context}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
