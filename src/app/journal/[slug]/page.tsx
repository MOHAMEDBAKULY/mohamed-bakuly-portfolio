import { notFound } from "next/navigation";
import { journalNotes } from "@/data/journal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Section } from "@/components/ui/Section";
import { getJournalNote } from "@/lib/content";
import { createMetadata } from "@/lib/metadata";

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
    description: note.excerpt,
    path: `/journal/${note.slug}`,
  });
}

export default async function JournalNotePage({ params }: JournalParams) {
  const { slug } = await params;
  const note = getJournalNote(slug);
  if (!note) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: note.title,
    description: note.excerpt,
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
      <p className="t-label text-muted">{note.topic}</p>
      <h1 className="t-h1 mt-5 max-w-3xl">{note.title}</h1>
      <div className="mt-12 max-w-2xl space-y-6 text-lg text-muted">
        {note.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <ArrowLink href="/journal" className="mt-12">
        Back to journal
      </ArrowLink>
    </Section>
  );
}
