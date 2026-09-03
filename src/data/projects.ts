import type { Project, ProjectImage } from "@/types/project";

function visual(slug: string, title: string): ProjectImage {
  return {
    src: `/projects/${slug}/hero.svg`,
    alt: `${title} visual placeholder — project photography forthcoming`,
    width: 1600,
    height: 1000,
  };
}

export const projects: Project[] = [
  {
    slug: "aws-pwani",
    title: "AWS Pwani",
    year: "2025",
    category: "Community · Brand · Campaign · Event",
    role: "Design Lead & Social Media Manager",
    organisation: "AWS User Groups Pwani",
    location: "Kenya",
    description:
      "A visual system and community campaign for AWS Community Day Kenya — Pwani Edition.",
    summary: "Building a visual system for AWS Community Day Kenya — Pwani Edition.",
    services: ["Brand identity", "Campaign design", "Event branding", "Social media"],
    tools: [],
    featured: true,
    order: 1,
    hero: {
      src: "/projects/aws-pwani/keynote-kadima-samuel.jpg",
      alt: "Campaign poster for AWS Community Day Kenya Pwani Edition featuring keynote speaker Kadima Samuel, Founder at Kubeverse and CNCF Kubestronaut. Event date 4 July 2026 at Swahili Pot Hub.",
      width: 819,
      height: 1024,
    },
    thumbnail: {
      src: "/projects/aws-pwani/keynote-kadima-samuel.jpg",
      alt: "AWS Community Day Kenya Pwani Edition keynote poster featuring Kadima Samuel.",
      width: 819,
      height: 1024,
    },
    gallery: [
      {
        src: "/projects/aws-pwani/keynote-kadima-samuel.jpg",
        alt: "Keynote announcement poster for Kadima Samuel at AWS Community Day Kenya Pwani Edition, with event date, venue and partner logos.",
        width: 819,
        height: 1024,
        caption: "Keynote announcement — Kadima Samuel",
      },
      {
        src: "/projects/aws-pwani/keynote-mahmoud-noor.jpg",
        alt: "Keynote announcement poster for Mahmoud Noor Mohamed at AWS Community Day Kenya Pwani Edition, Chief Mentor at Swahilipot Hub Foundation.",
        width: 819,
        height: 1024,
        caption: "Keynote announcement — Mahmoud Noor Mohamed",
      },
      {
        src: "/projects/aws-pwani/panel-disability-in-tech.jpg",
        alt: "Panel poster for Persons With Disability in Tech at AWS Community Day Kenya Pwani Edition, hosted by Moreen Issac with four panelists.",
        width: 819,
        height: 1024,
        caption: "Panel — Persons With Disability in Tech",
      },
      {
        src: "/projects/aws-pwani/tickets-countdown.jpg",
        alt: "Countdown campaign poster for AWS Community Day Kenya Pwani Edition showing five days to go and a ticket deadline of 3 July 2026.",
        width: 768,
        height: 1024,
        caption: "Ticket countdown — five days to go",
      },
      {
        src: "/projects/aws-pwani/tickets-closed.jpg",
        alt: "Announcement graphic for AWS Community Day Kenya Pwani Edition stating that online ticket sales are officially closed for the 4 July 2026 event.",
        width: 768,
        height: 1024,
        caption: "Online tickets closed",
      },
      {
        src: "/projects/aws-pwani/sponsor-moringa.png",
        alt: "Sponsor announcement poster welcoming Moringa to AWS Community Day Kenya Pwani Edition.",
        width: 819,
        height: 1024,
        caption: "Sponsor welcome — Moringa",
      },
      {
        src: "/projects/aws-pwani/speaker-series-session.png",
        alt: "Event flyer for the AWS Pwani Speaker Series featuring Saimanoj Seshagiri on Building M-Pesa-Scale Webhooks on AWS Lambda, 25 August 2026.",
        width: 768,
        height: 1024,
        caption: "Speaker Series — M-Pesa-scale webhooks session",
      },
      {
        src: "/projects/aws-pwani/speaker-series-thank-you.png",
        alt: "Thank-you poster for the AWS Pwani Speaker Series featuring Belinda Ntinyari, Cloud and DevOps Engineer and AWS Community Builder.",
        width: 768,
        height: 1024,
        caption: "Speaker Series — thank you, Belinda Ntinyari",
      },
    ],
    challenge:
      "AWS User Groups Pwani needed a visual language that could hold a community, a campaign and a live event at once — and grow a presence that had little existing social footprint.",
    approach:
      "The work started with the people in the room: what would make a coastal Kenya AWS community feel local, credible and worth showing up for. From there, the brand, campaign and event materials were treated as one system rather than separate deliverables.",
    design:
      "The identity was built to travel — from social posts to stage graphics, merchandise and print — so the community could recognise itself across every surface of AWS Community Day Kenya, Pwani Edition.",
    execution:
      "The system moved off the screen into posters, apparel, banners, stage graphics, YouTube thumbnails, social media and the materials people actually held at the event.",
    impact: [
      { value: "106 → 605", change: "+471%", context: "LinkedIn community growth" },
      { value: "0 → 132", context: "Instagram community launched" },
      { value: "70", context: "AWS Community Day tickets sold" },
    ],
    reflection:
      "Community design is not only a logo. It is a system that has to work in a room, on a feed, and over time. The growth followed the consistency of that system.",
    externalLinks: [],
  },
  {
    slug: "pycon-africa",
    title: "PyCon Africa",
    year: "2026",
    category: "Creative Direction · Brand · Community · Campaign",
    role: "Communications & Design Team Lead",
    organisation: "PyCon Africa",
    description:
      "Creative direction and communications for an international Python community conference.",
    summary: "Creative direction, brand and campaign work for an international community.",
    services: ["Creative direction", "Brand", "Campaign", "Communications"],
    tools: [],
    featured: true,
    order: 2,
    hero: {
      src: "/images/work/pycon-africa/kampala-advert.jpg",
      alt: "Promotional poster announcing PyCon Africa 2026 in Kampala, 7–11 October at Speke Resort Munyonyo, with a scan-to-buy-a-ticket QR code and a woman working on a laptop in a yellow PyCon Africa shirt.",
      width: 1024,
      height: 1024,
      fit: "contain",
    },
    thumbnail: {
      src: "/images/work/pycon-africa/kampala-advert.jpg",
      alt: "PyCon Africa 2026 Kampala campaign poster with ticket QR code and event dates.",
      width: 1024,
      height: 1024,
      fit: "contain",
    },
    gallery: [
      {
        src: "/images/work/pycon-africa/django-girls-workshop.png",
        alt: "Django Girls workshop flyer for PyCon Africa 2026 featuring two smiling women in yellow PyCon Africa shirts, a reserve-your-free-spot button, and a workshop date of 10 October 2026.",
        width: 1024,
        height: 1024,
        caption: "Django Girls workshop — reserve a free spot",
        fit: "contain",
      },
      {
        src: "/images/work/pycon-africa/django-girls-cohort.jpg",
        alt: "Django Girls at PyCon Africa 2026 flyer showing four smiling women in Django Girls shirts, promoting a free one-day website-building workshop on 10 October 2026.",
        width: 1024,
        height: 1024,
        caption: "Django Girls workshop — cohort announcement",
        fit: "contain",
      },
      {
        src: "/images/work/pycon-africa/hoodie-collection.jpg",
        alt: "PyCon Africa 2026 hoodie collection graphic with models in charcoal grey hoodies, a Python code snippet, and a pip install hoodie button.",
        width: 1024,
        height: 1024,
        caption: "Hoodie collection — pip install hoodie",
        fit: "contain",
      },
      {
        src: "/images/work/pycon-africa/oreilly-membership.png",
        alt: "PyCon Africa 2026 graphic announcing a free 30-day O’Reilly membership with every ticket, showing covers of Python for Data Analysis, Robust Python, and Think Python.",
        width: 1024,
        height: 1024,
        caption: "Ticket benefit — free 30-day O’Reilly membership",
        fit: "contain",
      },
      {
        src: "/images/work/pycon-africa/keynote-chris-orwa.jpg",
        alt: "Keynote speaker announcement for Chris Orwa at PyCon Africa 2026 in Kampala, with his portrait in a yellow polo and a talk date of 7 October 2026.",
        width: 1024,
        height: 1024,
        caption: "Keynote — Chris Orwa",
        fit: "contain",
      },
      {
        src: "/images/work/pycon-africa/keynote-guido-van-rossum.jpg",
        alt: "Closing keynote announcement for Guido van Rossum at PyCon Africa 2026, titled The Evolution of Python: Lessons from Its Creator, on 11 October 2026 from 4–5pm EAT.",
        width: 1024,
        height: 1024,
        caption: "Closing keynote — Guido van Rossum",
        fit: "contain",
      },
      {
        src: "/images/work/pycon-africa/sponsor-django-foundation.png",
        alt: "Announcement graphic welcoming the Django Software Foundation as diversity programs sponsor for PyCon Africa 2026.",
        width: 1024,
        height: 1024,
        caption: "Diversity programs sponsor — Django Software Foundation",
        fit: "contain",
      },
      {
        src: "/images/work/pycon-africa/bulk-tickets.jpg",
        alt: "Bulk tickets campaign for PyCon Africa 2026: groups of five or more drop to $54 from $79, with four smiling conference attendees wearing speaker badges.",
        width: 1024,
        height: 1024,
        caption: "Bulk tickets — $25 back per person",
        fit: "contain",
      },
      {
        src: "/images/work/pycon-africa/student-tickets.jpg",
        alt: "Last-chance student tickets graphic for PyCon Africa 2026 featuring speaker Sumaiya Nalubwago with a microphone, stating student tickets close this Wednesday.",
        width: 1024,
        height: 1024,
        caption: "Student tickets — last chance",
        fit: "contain",
      },
    ],
    challenge:
      "PyCon Africa needed communications and design that could hold an international community — clear enough for a conference, human enough for a continent-wide conversation.",
    approach:
      "The work sat at the intersection of brand, campaign and communications: one visual and verbal system that could introduce the event, gather the community and stay coherent across channels.",
    design:
      "Direction focused on a confident, continental presence — design that could travel across speakers, partners and audiences without losing the character of the community.",
    execution:
      "Campaign and communications materials were built for the channels a conference actually lives on: social, announcements, and the surfaces that carry a community toward a shared date.",
    impact: [
      { value: "4,500 → 5,080", change: "+12.9%", context: "LinkedIn growth" },
    ],
    reflection:
      "International community work is a design problem and a leadership problem. The system has to be clear enough that many people can carry it.",
    externalLinks: [],
  },
  {
    slug: "fotoally",
    title: "FotoAlly",
    category: "Product · UX/UI · Design Engineering",
    role: "Product designer",
    description:
      "Product thinking at the intersection of design and technology — UX/UI and design engineering for FotoAlly.",
    summary: "A product engagement exploring interface, flow and design engineering.",
    services: ["UX/UI", "Product design", "Design engineering"],
    tools: [],
    featured: true,
    order: 3,
    hero: {
      src: "/images/work/fotoally/photographer-home.jpg",
      alt: "FotoAlly photographer home dashboard on desktop, showing job listings, booking requests, a wallet balance card, and recent messages.",
      width: 1024,
      height: 709,
      fit: "contain",
    },
    thumbnail: {
      src: "/images/work/fotoally/photographer-home.jpg",
      alt: "FotoAlly photographer home dashboard with jobs, bookings, wallet, and messages.",
      width: 1024,
      height: 709,
      fit: "contain",
    },
    gallery: [
      {
        src: "/images/work/fotoally/choose-role.jpg",
        alt: "FotoAlly role selection screen asking how you will use the product, with client and creative options over a floral photograph.",
        width: 1024,
        height: 709,
        caption: "Choose your role — client or creative",
        fit: "contain",
      },
      {
        src: "/images/work/fotoally/create-account.jpg",
        alt: "FotoAlly create-account screen with a white signup form for username, email, and password over a floral photograph.",
        width: 1024,
        height: 709,
        caption: "Create your account",
        fit: "contain",
      },
      {
        src: "/images/work/fotoally/job-share-files.png",
        alt: "FotoAlly job details page for a birthday shoot beside a share-project-files upload panel for photos and videos.",
        width: 1024,
        height: 777,
        caption: "Job details and project file upload",
        fit: "contain",
      },
      {
        src: "/images/work/fotoally/photos-gallery.jpg",
        alt: "FotoAlly photos gallery modal with a featured birthday cake image and portrait thumbnails.",
        width: 1024,
        height: 709,
        caption: "Photos gallery modal",
        fit: "contain",
      },
    ],
    challenge:
      "FotoAlly needed a product surface that could make a technical idea feel usable — an interface people could understand without losing the capability underneath.",
    approach:
      "The work moved between product thinking and design engineering: mapping the experience, shaping the interface, and staying close to how the thing would actually be built.",
    design:
      "Screens and components were treated as a system — structure first, then the visual language that makes a product feel considered rather than assembled.",
    execution:
      "Design decisions were made with implementation in view, so the interface could move from concept toward a working product without being redrawn from scratch.",
    impact: [],
    reflection:
      "Product work is where design and technology stop being separate jobs. The interface has to be as considered as the idea it carries.",
    externalLinks: [],
  },
  {
    slug: "taylar",
    title: "Taylar",
    category: "Product · UX/UI · Frontend",
    role: "Product designer & frontend",
    description:
      "Design and frontend implementation for Taylar — a product engagement across UX/UI and the interface itself.",
    summary: "Design and frontend work for a digital product.",
    services: ["UX/UI", "Product design", "Frontend"],
    tools: [],
    featured: true,
    order: 4,
    hero: {
      src: "/images/work/taylar/hero.jpg",
      alt: "Taylr homepage hero with the serif logo and Shop, Collections, Custom, How It Works navigation over a sunlit atelier photograph. Headline “Made for you.” and buttons to shop the collection or create something custom.",
      width: 1776,
      height: 996,
      fit: "contain",
    },
    thumbnail: {
      src: "/images/work/taylar/hero.jpg",
      alt: "Taylr homepage hero: “Made for you.” over a sunlit atelier with Shop the collection and Create something custom.",
      width: 1776,
      height: 996,
      fit: "contain",
    },
    gallery: [
      {
        src: "/images/work/taylar/home.jpg",
        alt: "Taylr homepage featured collection grid of three Amina Atelier pieces — Silk Slip Dress, Soft Day Suit, and Occasion Co-ord — with Kenyan shilling prices and colour swatches.",
        width: 1776,
        height: 996,
        caption: "Homepage — featured collection",
        fit: "contain",
      },
      {
        src: "/images/work/taylar/shop.jpg",
        alt: "Taylr shop catalog with a left sidebar for sort, availability, colour, and KES price filters beside a product grid of made-to-measure garments.",
        width: 1776,
        height: 996,
        caption: "Shop — catalog and filters",
        fit: "contain",
      },
      {
        src: "/images/work/taylar/collections.jpg",
        alt: "Taylr Collections page titled Featured edits, with a 2×2 editorial grid of Dresses, Suits, Tops, and Skirts collection cards.",
        width: 1776,
        height: 996,
        caption: "Collections — featured edits",
        fit: "contain",
      },
      {
        src: "/images/work/taylar/product.jpg",
        alt: "Taylr product page for the Amina Atelier Silk Slip Dress, with a rose silk gallery, colour and fabric options, complexity tiers, and custom centimetre measurement fields.",
        width: 1776,
        height: 996,
        caption: "Product — Silk Slip Dress",
        fit: "contain",
      },
      {
        src: "/images/work/taylar/custom.jpg",
        alt: "Taylr custom page Bring your idea, with a dress sketch, reference-image upload, category, colour, fabric, and complexity options, plus centimetre measurement inputs.",
        width: 1776,
        height: 996,
        caption: "Custom — bring your idea",
        fit: "contain",
      },
      {
        src: "/images/work/taylar/how-it-works.jpg",
        alt: "Taylr How It Works page with a four-step process: choose a design, customize and measure, review and pay, and track production, plus a Shop the collection button.",
        width: 1776,
        height: 996,
        caption: "How it works — four-step process",
        fit: "contain",
      },
      {
        src: "/images/work/taylar/atelier.jpg",
        alt: "Taylr homepage Amina Atelier section: Nairobi maker profile with atelier photography, 4.9 rating, 18 designs, 10-day average turnaround, and a View collection button.",
        width: 1776,
        height: 996,
        caption: "The atelier — Amina Atelier",
        fit: "contain",
      },
    ],
    challenge:
      "Taylar needed an experience that could be designed and then built — not a set of screens that would later be translated by someone else.",
    approach:
      "The process held design and frontend together: decisions about structure, interaction and visual language were made with the implementation in the same conversation.",
    design:
      "The interface was shaped as a working system — typography, spacing and components that could survive being coded, not only presented.",
    execution:
      "Frontend work carried the design into the product, keeping the intended hierarchy and interaction intact.",
    impact: [],
    reflection:
      "When design and frontend stay close, the product does not lose its intention between Figma and the browser.",
    externalLinks: [],
  },
  {
    slug: "city-mobility",
    title: "City Mobility",
    category: "UX/UI · Product Design · Research",
    role: "UX/UI designer",
    description:
      "A UX/UI case study on urban mobility — research, product design and interface thinking for how people move through a city.",
    summary: "Research-led product design for urban mobility.",
    services: ["UX/UI", "Product design", "Research"],
    tools: [],
    featured: false,
    order: 5,
    hero: visual("city-mobility", "City Mobility"),
    thumbnail: visual("city-mobility", "City Mobility"),
    gallery: [visual("city-mobility", "City Mobility")],
    challenge:
      "City mobility products fail when they treat movement as a map problem instead of a people problem. The work had to start with how people actually decide, wait and move.",
    approach:
      "Research informed the product decisions: who is moving, under what constraints, and what an interface can honestly help with.",
    design:
      "The interface was designed to reduce friction — clear hierarchy, readable states, and a structure that could hold a complex urban task without looking complex.",
    execution:
      "Flows and screens were developed as a case study in product thinking: from research notes to an interface that could be evaluated, not only admired.",
    impact: [],
    reflection:
      "Mobility design is behavioural. The better you understand the decision in the street, the clearer the screen can become.",
    externalLinks: [
      { label: "Behance", href: "https://www.behance.net/bakulybakulain" },
    ],
  },
  {
    slug: "savannah-pay",
    title: "Savannah Pay",
    category: "Product · UX/UI",
    role: "Product designer",
    description:
      "Product and UX/UI design for Savannah Pay — an interface for a payments experience.",
    summary: "Product and interface design for a payments experience.",
    services: ["Product design", "UX/UI"],
    tools: [],
    featured: false,
    order: 6,
    hero: visual("savannah-pay", "Savannah Pay"),
    thumbnail: visual("savannah-pay", "Savannah Pay"),
    gallery: [visual("savannah-pay", "Savannah Pay")],
    challenge:
      "Payments products have little room for confusion. Savannah Pay needed an interface that could make a financial action feel clear, calm and trustworthy.",
    approach:
      "The work focused on the moments that matter in a payments flow — orientation, confirmation and recovery — before decorating the surface.",
    design:
      "Visual language stayed restrained so hierarchy could do the work: what to read first, what to tap, and what just happened.",
    execution:
      "Screens were designed as a product system — states and components that could support a real payments journey.",
    impact: [],
    reflection:
      "In financial interfaces, trust is a design outcome. Clarity is the feature.",
    externalLinks: [],
  },
  {
    slug: "flare",
    title: "FLARE",
    category: "Brand Identity · Art Direction",
    role: "Brand designer",
    description:
      "Brand identity and art direction for FLARE — a visual system built to hold a distinct presence.",
    summary: "Identity and art direction for a brand system.",
    services: ["Brand identity", "Art direction"],
    tools: [],
    featured: false,
    order: 7,
    hero: visual("flare", "FLARE"),
    thumbnail: visual("flare", "FLARE"),
    gallery: [visual("flare", "FLARE")],
    challenge:
      "FLARE needed an identity with heat and control — a brand that could be recognised without becoming loud for its own sake.",
    approach:
      "Art direction led the system: a clear visual attitude first, then the applications that would test whether that attitude could hold.",
    design:
      "The identity was built as a set of decisions — type, colour, composition — that could move across brand surfaces without being reinvented each time.",
    execution:
      "Applications were used to prove the system: the brand had to work in use, not only as a mark on a page.",
    impact: [],
    reflection:
      "Art direction is the difference between a logo and a brand people can feel.",
    externalLinks: [],
  },
  {
    slug: "loose-cut",
    title: "Loose Cut",
    category: "Brand Identity · Visual Direction",
    role: "Brand designer",
    description:
      "Brand identity and visual direction for Loose Cut — a system with room to move.",
    summary: "Identity and visual direction with a looser, more human register.",
    services: ["Brand identity", "Visual direction"],
    tools: [],
    featured: false,
    order: 8,
    hero: visual("loose-cut", "Loose Cut"),
    thumbnail: visual("loose-cut", "Loose Cut"),
    gallery: [visual("loose-cut", "Loose Cut")],
    challenge:
      "Loose Cut needed an identity that could feel considered without feeling tight — a brand with room in it.",
    approach:
      "Visual direction was used to set the temperature of the brand: how much structure, how much ease, and where the eye should rest.",
    design:
      "The system balanced restraint and character so applications could stay recognisable without becoming rigid.",
    execution:
      "The identity was tested across brand surfaces to see whether the looseness still held as a system.",
    impact: [],
    reflection:
      "Not every brand should be locked down. Some need a system that knows how to breathe.",
    externalLinks: [],
  },
  {
    slug: "the-veridian-axis",
    title: "The Veridian Axis",
    category: "Brand Identity · Social Campaign",
    role: "Brand designer",
    description:
      "Brand identity and social campaign for The Veridian Axis — a system built for the feed as much as the mark.",
    summary: "Identity and campaign work designed to live in social space.",
    services: ["Brand identity", "Social campaign"],
    tools: [],
    featured: false,
    order: 9,
    hero: visual("the-veridian-axis", "The Veridian Axis"),
    thumbnail: visual("the-veridian-axis", "The Veridian Axis"),
    gallery: [visual("the-veridian-axis", "The Veridian Axis")],
    challenge:
      "The Veridian Axis needed a brand that could survive the pace of a social campaign — recognisable in a mark, and still useful as a series of posts.",
    approach:
      "Identity and campaign were designed together, so the brand would not have to be restyled every time it entered a feed.",
    design:
      "The visual system was built for repetition: a structure that could hold new messages without losing the brand.",
    execution:
      "Campaign applications tested whether the identity could stay coherent when it had to move quickly and often.",
    impact: [],
    reflection:
      "A social campaign is a stress test for a brand system. If the identity cannot keep up, it was never a system.",
    externalLinks: [],
  },
];
