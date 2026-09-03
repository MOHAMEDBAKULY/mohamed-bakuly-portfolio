"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
};

export function NavLink({ href, children, className, onClick }: NavLinkProps) {
  const pathname = usePathname();
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(href === "/" ? pathname === "/" : pathname.startsWith(href));
  }, [href, pathname]);

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "t-small tracking-wide transition-colors hover:text-foreground",
        active ? "text-foreground" : "text-muted",
        className,
      )}
    >
      {children}
    </Link>
  );
}
