import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const actionClass = cn(
  "inline-flex min-h-12 items-center justify-center rounded-[var(--radius-sm)] px-6 text-sm font-medium tracking-wide",
  "transition-transform duration-150 ease-out active:scale-[0.97]",
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus)]",
  "motion-reduce:transition-none motion-reduce:active:scale-100",
);

export default function NotFound() {
  return (
    <Container className="status-enter py-32">
      <div className="min-w-0 max-w-xl">
        <p className="t-label text-muted">404</p>
        <h1 className="t-h1 mt-5 break-words text-balance">This page wandered off.</h1>
        <p className="mt-6 break-words text-muted">
          The address does not match anything on the site. Home and selected work are still here.
        </p>
        <div className="mt-8 flex min-w-0 flex-wrap gap-3">
          <Link
            href="/"
            className={cn(actionClass, "bg-foreground text-background hover:bg-accent hover:text-on-strong")}
          >
            Home
          </Link>
          <Link
            href="/work"
            className={cn(
              actionClass,
              "border border-foreground/20 bg-transparent hover:border-foreground hover:bg-foreground hover:text-background",
            )}
          >
            Work
          </Link>
        </div>
      </div>
    </Container>
  );
}
