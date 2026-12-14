"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { track } from "@vercel/analytics";
import { primaryNav, siteConfig } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { NavLink } from "@/components/navigation/NavLink";
import { MobileNav } from "@/components/navigation/MobileNav";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => setOpen(false), []);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <Container className="grid h-16 grid-cols-[1fr_auto] items-center md:grid-cols-[1fr_auto_1fr] lg:h-[4.5rem]">
        <Link
          href="/"
          className="t-label justify-self-start rounded-[var(--radius-sm)] text-foreground"
        >
          Mohamed Bakuly
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {primaryNav.map((item) => (
            <NavLink key={item.href} href={item.href}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center justify-end gap-6 md:flex">
          <a
            href={siteConfig.cvHref}
            download
            onClick={() => track("cv_download")}
            className="t-small rounded-[var(--radius-sm)] text-muted hover:text-foreground"
          >
            Download CV ↓
          </a>
          <Link
            href="/contact"
            onClick={() => track("contact_click", { source: "nav" })}
            className="t-small inline-flex items-center gap-1 rounded-[var(--radius-sm)] font-medium"
          >
            Let&apos;s talk
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="t-label inline-flex min-h-11 min-w-11 items-center justify-center justify-self-end rounded-[var(--radius-sm)] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
        >
          Menu
        </button>
      </Container>
      <MobileNav open={open} onClose={closeMenu} triggerRef={menuButtonRef} />
    </header>
  );
}
