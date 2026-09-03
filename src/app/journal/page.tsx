import Link from "next/link";
import { journalIntro, journalNotes } from "@/data/journal";
import { Section } from "@/components/ui/Section";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Journal",
  description: "Thinking out loud on AI, psychology, design systems and community building.",
  path: "/journal",
});

export default function JournalPage() {
  return (
    <Section className="pt-16 md:pt-24">
      <p className="t-label text-muted">Journal</p>
      <h1 className="t-h1 mt-5">Thinking out loud.</h1>
      <p className="mt-6 max-w-xl text-lg text-muted">{journalIntro}</p>
      <div className="mt-16 divide-y divide-border border-y border-border">
        {journalNotes.map((note) => (
          <article key={note.slug} className="py-8">
            <p className="t-label text-muted">{note.topic}</p>
            <h2 className="t-h3 mt-3">
              <Link href={`/journal/${note.slug}`} className="hover:text-accent">
                {note.title}
              </Link>
            </h2>
            <p className="mt-3 max-w-2xl text-muted">{note.excerpt}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
