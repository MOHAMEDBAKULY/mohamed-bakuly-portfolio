"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

export function ProjectViewTracker({ slug }: { slug: string }) {
  useEffect(() => {
    track("project_view", { slug });
  }, [slug]);

  return null;
}
