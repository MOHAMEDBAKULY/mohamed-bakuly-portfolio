"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Container className="py-32">
      <h1 className="t-h1">Something slipped.</h1>
      <p className="mt-6 max-w-md text-muted">
        The page hit an unexpected error. You can try again, or go back to the work.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-12 items-center bg-foreground px-6 text-sm font-medium text-background"
        >
          Try again
        </button>
        <Link
          href="/work"
          className="inline-flex min-h-12 items-center px-6 text-sm font-medium"
        >
          Selected work
        </Link>
      </div>
    </Container>
  );
}
