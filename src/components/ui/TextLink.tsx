import Link from "next/link";
import { cn } from "@/lib/utils";

type TextLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
};

export function TextLink({ href, children, className, external }: TextLinkProps) {
  const isExternal = external ?? (href.startsWith("http") || href.startsWith("mailto:"));

  return (
    <Link
      href={href}
      className={cn(
        "rounded-[var(--radius-sm)] underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-accent hover:text-accent",
        className,
      )}
      {...(isExternal ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
    </Link>
  );
}
