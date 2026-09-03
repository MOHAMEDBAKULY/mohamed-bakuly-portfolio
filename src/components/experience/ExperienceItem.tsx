"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ArrowLink } from "@/components/ui/ArrowLink";
import type { ExperienceItem as ExperienceItemType } from "@/types/experience";

type ExperienceItemProps = {
  item: ExperienceItemType;
};

export function ExperienceItem({ item }: ExperienceItemProps) {
  const [open, setOpen] = useState(false);

  return (
    <article className="border-t border-border py-6">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="grid w-full grid-cols-1 items-start gap-3 text-left md:grid-cols-12"
        aria-expanded={open}
      >
        <p className="t-small text-muted md:col-span-3">{item.period}</p>
        <div className="md:col-span-8">
          <p className="t-h3 uppercase">{item.organisation}</p>
          <p className="mt-1 text-muted">{item.role}</p>
        </div>
        <ChevronDown
          aria-hidden="true"
          className={`size-5 justify-self-end text-muted transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open ? (
        <div className="mt-5 max-w-2xl md:ml-[25%]">
          <p className="text-muted">{item.summary}</p>
          {item.href ? (
            <ArrowLink href={item.href} className="mt-4">
              Related work
            </ArrowLink>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
