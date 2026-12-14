"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { ArrowLink } from "@/components/ui/ArrowLink";
import type { ExperienceItem as ExperienceItemType } from "@/types/experience";

type ExperienceItemProps = {
  item: ExperienceItemType;
};

export function ExperienceItem({ item }: ExperienceItemProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <article className="border-t border-border py-6">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="grid w-full grid-cols-1 items-start gap-3 rounded-[var(--radius-sm)] text-left md:grid-cols-12"
        aria-expanded={open}
        aria-controls={panelId}
      >
        <p className="t-small text-muted md:col-span-3">{item.period}</p>
        <div className="md:col-span-8">
          <p className="t-h3 uppercase">{item.organisation}</p>
          <p className="mt-1 text-muted">{item.role}</p>
        </div>
        <ChevronDown
          aria-hidden="true"
          className={`size-5 justify-self-end text-muted transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="mt-5 max-w-2xl md:ml-[25%]"
      >
        <p className="text-muted">{item.summary}</p>
        {item.href ? (
          <ArrowLink href={item.href} className="mt-4">
            Related work
          </ArrowLink>
        ) : null}
      </div>
    </article>
  );
}
