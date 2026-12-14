"use client";

import { track } from "@vercel/analytics";
import { socials } from "@/data/socials";
import { cn } from "@/lib/utils";

type SocialLinksProps = {
  className?: string;
  variant?: "text" | "compact";
};

export function SocialLinks({ className, variant = "text" }: SocialLinksProps) {
  const links = socials.filter((item) => item.id !== "email");

  return (
    <ul className={cn("flex flex-wrap items-center gap-x-5 gap-y-2", className)}>
      {links.map((item) => (
        <li key={item.id}>
          <a
            href={item.href}
            target="_blank"
            rel="noreferrer"
            onClick={() => track("social_click", { network: item.id })}
            className="t-small rounded-[var(--radius-sm)] text-muted transition-colors hover:text-foreground"
          >
            {variant === "compact" ? item.label : item.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
