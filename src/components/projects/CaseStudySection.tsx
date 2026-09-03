import { Container } from "@/components/ui/Container";

type CaseStudySectionProps = {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
};

export function CaseStudySection({ eyebrow, title, children }: CaseStudySectionProps) {
  return (
    <section className="border-t border-border py-16 md:py-20">
      <Container className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="t-label text-muted">{eyebrow}</p>
          <h2 className="t-h3 mt-3">{title}</h2>
        </div>
        <div className="max-w-2xl text-lg text-muted lg:col-span-8">{children}</div>
      </Container>
    </section>
  );
}
