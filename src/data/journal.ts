export type JournalCoverImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

export type JournalNote = {
  slug: string;
  title: string;
  topic: string;
  /** ISO date string (YYYY-MM-DD). Omitted notes skip the date row. */
  date?: string;
  excerpt?: string;
  coverImage?: JournalCoverImage;
  body: string[];
};

export const journalIntro =
  "Notes on AI, psychology, design systems, and the communities that carry the work.";

export const journalNotes: JournalNote[] = [
  {
    slug: "ai-and-creativity",
    title: "AI as creative leverage",
    topic: "AI and creativity",
    date: "2025-11-12",
    excerpt:
      "AI belongs in the workflow: exploration, ideation, production speed. Not in place of the designer.",
    body: [
      "AI has become part of my creative workflow, from visual exploration and ideation to accelerating production and experimentation.",
      "The useful question is not whether the tool can make an image. It is whether it helps you see a direction sooner, then get out of the way so judgement can do the rest.",
      "I use Midjourney, Adobe Firefly, DALL·E and Ideogram as leverage. The work still has to be designed.",
    ],
  },
  {
    slug: "psychology-and-ux",
    title: "People, then the interface",
    topic: "Psychology and UX",
    date: "2025-09-03",
    excerpt:
      "Psychology is not the headline identity. It is the reason some interfaces feel like they understand the person using them.",
    body: [
      "Currently studying Psychology at the University of Nairobi, I'm particularly interested in how people interact with technology and how understanding behaviour can lead to better experiences.",
      "A background in Information Technology gives the work a technical floor. Psychology asks a different question: what is the person actually doing, fearing, deciding?",
      "The result should be work that isn't only designed to look good, but designed to communicate, function and connect.",
    ],
  },
  {
    slug: "community-as-design",
    title: "Communities are designed too",
    topic: "Community building",
    date: "2025-06-18",
    excerpt:
      "A community needs a visual system the same way a product needs an interface: something people can recognise and carry.",
    body: [
      "I've helped build technology communities through visual communication, campaigns, events and creative leadership.",
      "AWS User Groups Pwani and PyCon Africa are not side projects. They are design problems with rooms, tickets, feeds and people who have to decide to show up.",
      "The brand is doing its job when the community can recognise itself, and when someone new can tell they are in the right place.",
    ],
  },
];
