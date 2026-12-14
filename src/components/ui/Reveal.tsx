"use client";

import { useCallback, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const motionTags = {
  div: motion.div,
  section: motion.section,
  li: motion.li,
  article: motion.article,
} as const;

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: keyof typeof motionTags;
};

export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const Tag = motionTags[as];
  const reduceMotion = useReducedMotion();
  const [forced, setForced] = useState(false);

  const revealOnFocus = useCallback(() => {
    setForced(true);
  }, []);

  if (reduceMotion === true) {
    return <Tag className={cn(className)}>{children}</Tag>;
  }

  return (
    <Tag
      className={cn(className)}
      initial={{ opacity: 0, y: 24 }}
      animate={forced ? { opacity: 1, y: 0 } : undefined}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      onFocusCapture={revealOnFocus}
    >
      {children}
    </Tag>
  );
}
