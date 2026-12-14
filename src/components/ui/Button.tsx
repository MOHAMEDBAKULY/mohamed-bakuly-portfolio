import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-foreground text-background hover:bg-accent hover:text-on-strong",
  ghost:
    "border border-foreground/20 bg-transparent text-foreground hover:border-foreground hover:bg-foreground hover:text-background",
  strong:
    "bg-surface-strong text-on-strong hover:bg-accent",
} as const;

type CommonProps = {
  children: React.ReactNode;
  className?: string;
  variant?: keyof typeof variants;
};

type ButtonAsButton = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps & {
  href: string;
  download?: boolean;
  onClick?: () => void;
};

export function Button({
  children,
  className,
  variant = "primary",
  href,
  ...props
}: ButtonAsButton | ButtonAsLink) {
  const classes = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-sm)] px-6 text-sm font-medium tracking-wide",
    variants[variant],
    className,
  );

  if (href) {
    const linkProps = props as ButtonAsLink;
    const isExternal = href.startsWith("http") || href.startsWith("mailto:");
    return (
      <Link
        href={href}
        className={classes}
        onClick={linkProps.onClick}
        {...(isExternal ? { target: "_blank", rel: "noreferrer" } : {})}
        {...(linkProps.download ? { download: true } : {})}
      >
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
