"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { primaryNav } from "@/data/site";
import { siteConfig } from "@/data/site";
import { SocialLinks } from "@/components/navigation/SocialLinks";
import { NavLink } from "@/components/navigation/NavLink";

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileNav({ open, onClose }: MobileNavProps) {
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="mobile-navigation"
      className="fixed inset-0 z-50 flex flex-col bg-surface-strong text-on-strong md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation"
    >
      <div className="flex items-center justify-between px-[var(--gutter)] py-5">
        <p className="t-label text-on-strong/70">Mohamed</p>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex min-h-11 min-w-11 items-center justify-center"
          aria-label="Close menu"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <nav className="flex flex-1 flex-col justify-center px-[var(--gutter)]">
        <ul className="space-y-2">
          {primaryNav.map((item) => (
            <li key={item.href}>
              <NavLink
                href={item.href}
                onClick={onClose}
                className="t-h1 block py-2 text-on-strong"
              >
                {item.label}
              </NavLink>
            </li>
          ))}
          <li>
            <Link
              href="/contact"
              onClick={onClose}
              className="t-h1 inline-flex items-center gap-3 py-2"
            >
              Let&apos;s talk
              <ArrowUpRight className="size-8" aria-hidden="true" />
            </Link>
          </li>
        </ul>
      </nav>

      <div className="space-y-5 px-[var(--gutter)] pb-10">
        <a
          href={siteConfig.cvHref}
          download
          className="t-small inline-flex min-h-11 items-center"
        >
          Download CV ↓
        </a>
        <SocialLinks className="text-on-strong [&_a]:text-on-strong/70 [&_a:hover]:text-on-strong" />
        <p className="t-small text-on-strong/50">{siteConfig.location}</p>
      </div>
    </div>
  );
}
