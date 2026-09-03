import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

type SectionProps = {
  children: React.ReactNode;
  id?: string;
  className?: string;
  containerClassName?: string;
};

export function Section({ children, id, className, containerClassName }: SectionProps) {
  return (
    <section id={id} className={cn("py-20 md:py-28 lg:py-32", className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
