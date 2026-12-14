import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

type SectionProps = {
  children: React.ReactNode;
  id?: string;
  className?: string;
  containerClassName?: string;
  /** When set, allows in-page links (e.g. Skip / View work) to move focus here. */
  tabIndex?: number;
};

export function Section({
  children,
  id,
  className,
  containerClassName,
  tabIndex,
}: SectionProps) {
  return (
    <section
      id={id}
      tabIndex={tabIndex}
      className={cn(
        "py-20 md:py-28 lg:py-32",
        tabIndex === -1 && "outline-none",
        className,
      )}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
