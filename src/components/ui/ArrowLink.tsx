import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ArrowLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
  onClick?: () => void;
};

export function ArrowLink({ href, children, className, external, onClick }: ArrowLinkProps) {
  const isExternal = external ?? (href.startsWith("http") || href.startsWith("mailto:"));

  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "group inline-flex items-center gap-2 rounded-[var(--radius-sm)] text-sm font-medium tracking-wide",
        className,
      )}
      {...(isExternal ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      <span className="underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-current">
        {children}
      </span>
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 transition-transform duration-300 ease-[var(--ease)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}
