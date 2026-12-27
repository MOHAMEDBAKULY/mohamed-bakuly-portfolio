import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { journalNotes } from "@/data/journal";
import { Section } from "@/components/ui/Section";
import { getJournalNote } from "@/lib/content";
import { createMetadata } from "@/lib/metadata";
import { cn, formatDate } from "@/lib/utils";

type JournalParams = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return journalNotes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: JournalParams) {
  const { slug } = await params;
  const note = getJournalNote(slug);
  if (!note) return {};
  return createMetadata({
    title: note.title,
    description: note.excerpt?.trim() || note.title,
    path: `/journal/${note.slug}`,
  });
}

const backLinkClass = cn(
  "group mt-12 inline-flex items-center gap-2 rounded-[var(--radius-sm)] text-sm font-medium tracking-wide",
  "transition-transform duration-150 ease-out active:scale-[0.97]",
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus)]",
  "motion-reduce:transition-none motion-reduce:active:scale-100",
);

export default async function JournalNotePage({ params }: JournalParams) {
  const { slug } = await params;
  const note = getJournalNote(slug);
  if (!note) notFound();

  const excerpt = note.excerpt?.trim();
  const formattedDate = formatDate(note.date);
  const coverSrc = note.coverImage?.src?.trim();
  const coverAlt = note.coverImage?.alt?.trim() || "";
  const paragraphs = note.body?.filter((paragraph) => paragraph?.trim()) ?? [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: note.title,
    description: excerpt || note.title,
    ...(note.date ? { datePublished: note.date } : {}),
    author: {
      "@type": "Person",
      name: "Mohamed Rashid Khamis Bakuly",
    },
  };

  return (
    <Section className="pt-16 md:pt-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-w-0">
        <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
          <p className="t-label min-w-0 break-words text-muted">{note.topic}</p>
          {formattedDate && note.date ? (
            <time dateTime={note.date} className="t-small shrink-0 tabular-nums text-muted">
              {formattedDate}
            </time>
          ) : null}
        </div>

        <h1 className="t-h1 mt-5 max-w-3xl min-w-0 break-words hyphens-auto text-balance">
          {note.title}
        </h1>

        {excerpt ? (
          <p className="mt-6 max-w-2xl min-w-0 break-words text-lg text-muted">{excerpt}</p>
        ) : null}
      </div>

      {coverSrc ? (
        <div className="relative mt-10 aspect-[16/9] w-full min-w-0 overflow-hidden bg-surface">
          <Image
            src={coverSrc}
            alt={coverAlt}
            fill
            sizes="(min-width: 1024px) 70vw, 100vw"
            className="object-cover"
            priority
          />
        </div>
      ) : null}

      {paragraphs.length > 0 ? (
        <div className="mt-12 max-w-2xl min-w-0 space-y-6 text-lg text-muted">
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="break-words">
              {paragraph}
            </p>
          ))}
        </div>
      ) : null}

      <Link href="/journal" className={backLinkClass}>
        <span className="underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-current">
          Back to journal
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
        />
      </Link>
    </Section>
  );
}
