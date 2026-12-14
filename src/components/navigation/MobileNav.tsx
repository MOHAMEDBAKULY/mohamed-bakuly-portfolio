"use client";

import { useEffect, useRef, type RefObject } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, X } from "lucide-react";
import { primaryNav } from "@/data/site";
import { siteConfig } from "@/data/site";
import { SocialLinks } from "@/components/navigation/SocialLinks";
import { NavLink } from "@/components/navigation/NavLink";
import { cn } from "@/lib/utils";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

const pressClass =
  "transition-transform duration-150 ease-[var(--ease)] active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100";

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
};

export function MobileNav({ open, onClose, triggerRef }: MobileNavProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const menuTrigger = triggerRef.current;

    const frame = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((el) => !el.hasAttribute("disabled") && el.tabIndex !== -1);

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (active === first || !dialogRef.current.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      menuTrigger?.focus();
    };
  }, [open, onClose, triggerRef]);

  if (!open) return null;

  return (
    <div
      ref={dialogRef}
      id="mobile-navigation"
      className="mobile-nav-enter fixed inset-0 z-50 flex flex-col bg-surface-strong text-on-strong md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation"
    >
      <div className="flex items-center justify-between px-[var(--gutter)] py-5">
        <p className="t-label text-on-strong/70">Mohamed</p>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className={cn(
            "inline-flex min-h-11 min-w-11 items-center justify-center",
            pressClass,
          )}
          aria-label="Close menu"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <nav className="flex flex-1 flex-col justify-center overflow-x-hidden px-[var(--gutter)]">
        <ul className="space-y-2">
          {primaryNav.map((item) => (
            <li key={item.href}>
              <NavLink
                href={item.href}
                onClick={onClose}
                className={cn(
                  "t-h1 block max-w-full break-words py-2 text-on-strong",
                  pressClass,
                )}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
          <li>
            <Link
              href="/contact"
              onClick={onClose}
              className={cn(
                "t-h1 inline-flex max-w-full items-center gap-3 break-words py-2",
                pressClass,
              )}
            >
              Let&apos;s talk
              <ArrowUpRight className="size-8 shrink-0" aria-hidden="true" />
            </Link>
          </li>
        </ul>
      </nav>

      <div className="space-y-5 px-[var(--gutter)] pb-10">
        <a
          href={siteConfig.cvHref}
          download
          className={cn(
            "t-small inline-flex min-h-11 items-center gap-2",
            pressClass,
          )}
        >
          Download CV
          <ArrowDown className="size-3.5" aria-hidden="true" />
        </a>
        <SocialLinks className="text-on-strong [&_a]:text-on-strong/70 [&_a:hover]:text-on-strong" />
        <p className="t-small text-on-strong/50">{siteConfig.location}</p>
      </div>
    </div>
  );
}
