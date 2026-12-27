import Image from "next/image";
import Link from "next/link";
import { journalIntro, journalNotes } from "@/data/journal";
import { Section } from "@/components/ui/Section";
import { createMetadata } from "@/lib/metadata";
import { cn, formatDate } from "@/lib/utils";

export const metadata = createMetadata({
  title: "Journal",
  description: "Thinking out loud on AI, psychology, design systems and community building.",
  path: "/journal",
});

const pressableLink =
  "rounded-[var(--radius-sm)] transition-transform duration-150 ease-out active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus)] motion-reduce:transition-none motion-reduce:active:scale-100";

export default function JournalPage() {
  const hasNotes = journalNotes.length > 0;

  return (
    <Section className="pt-16 md:pt-24">
      <div className="min-w-0">
        <p className="t-label text-muted">Journal</p>
        <h1 className="t-h1 mt-5 break-words hyphens-auto text-balance">Thinking out loud.</h1>
        <p className="mt-6 max-w-xl break-words text-lg text-muted">{journalIntro}</p>
      </div>

      {hasNotes ? (
        <div className="mt-16 min-w-0 divide-y divide-border border-y border-border">
          {journalNotes.map((note) => {
            const excerpt = note.excerpt?.trim();
            const formattedDate = formatDate(note.date);
            const coverSrc = note.coverImage?.src?.trim();

            return (
              <article key={note.slug} className="min-w-0 py-8">
                <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                  <p className="t-label min-w-0 break-words text-muted">{note.topic}</p>
                  {formattedDate && note.date ? (
                    <time
                      dateTime={note.date}
                      className="t-small shrink-0 tabular-nums text-muted"
                    >
                      {formattedDate}
                    </time>
                  ) : null}
                </div>

                {coverSrc ? (
                  <div className="relative mt-5 aspect-[16/9] w-full min-w-0 overflow-hidden bg-surface">
                    <Image
                      src={coverSrc}
                      alt={note.coverImage?.alt?.trim() || ""}
                      fill
                      sizes="(min-width: 1024px) 70vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                ) : null}

                <h2 className="t-h3 mt-3 min-w-0 break-words hyphens-auto text-balance">
                  <Link
                    href={`/journal/${note.slug}`}
                    className={cn(
                      "hover:text-accent",
                      pressableLink,
                      "inline max-w-full",
                    )}
                  >
                    {note.title}
                  </Link>
                </h2>

                {excerpt ? (
                  <p className="mt-3 line-clamp-3 max-w-2xl min-w-0 break-words text-muted">
                    {excerpt}
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="mt-16 min-w-0 border border-border bg-surface px-6 py-12 md:px-10">
          <p className="t-label text-muted">Empty for now</p>
          <h2 className="t-h3 mt-4 max-w-md break-words text-balance">
            No journal entries yet.
          </h2>
          <p className="mt-3 max-w-md break-words text-muted">
            New notes will show up here. In the meantime, the selected work is ready to browse.
          </p>
          <Link
            href="/work"
            className={cn(
              "mt-8 inline-flex min-h-12 items-center bg-foreground px-6 text-sm font-medium text-background",
              pressableLink,
            )}
          >
            Selected work
          </Link>
        </div>
      )}
    </Section>
  );
}
