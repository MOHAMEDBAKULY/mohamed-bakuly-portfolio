"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { track } from "@vercel/analytics";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-[calc(100svh-4.5rem)] overflow-hidden pb-16 pt-16 md:pb-24 md:pt-24">
      <Container className="flex min-h-[calc(100svh-9rem)] flex-col justify-between">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="t-label mb-8 text-muted">{siteConfig.name}</p>
          <h1 className="sr-only">
            {siteConfig.name}, {siteConfig.disciplines.join(", ")}
          </h1>
          <p className="t-display max-w-[14ch] text-balance" aria-hidden="true">
            {siteConfig.name}
          </p>
        </motion.div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:items-end">
          <motion.ul
            className="space-y-1 lg:col-span-5"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.6,
              delay: reduceMotion ? 0 : 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {siteConfig.disciplines.map((item) => (
              <li key={item} className="t-h3 uppercase tracking-[0.04em]">
                {item}
              </li>
            ))}
          </motion.ul>

          <motion.div
            className="lg:col-span-7"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.6,
              delay: reduceMotion ? 0 : 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p className="t-serif max-w-xl text-2xl leading-snug md:text-3xl">
              {siteConfig.positioning}
            </p>
            <p className="t-small mt-8 text-muted">{siteConfig.location}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button
                href="#selected-work"
                onClick={() => {
                  requestAnimationFrame(() => {
                    document
                      .getElementById("selected-work")
                      ?.focus({ preventScroll: true });
                  });
                }}
              >
                View work
                <ArrowDown className="size-4" aria-hidden="true" />
              </Button>
              <Button
                href="/contact"
                variant="ghost"
                onClick={() => track("contact_click", { source: "hero" })}
              >
                Let&apos;s talk
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Button>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
