import { siteConfig } from "@/data/site";
import { ContactForm } from "@/components/contact/ContactForm";
import { SocialLinks } from "@/components/navigation/SocialLinks";
import { Section } from "@/components/ui/Section";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Contact",
  description:
    "Have a brand to shape, product to design, community to grow or idea to explore? Talk to Mohamed Bakuly.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <Section className="pt-16 md:pt-24">
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="t-label text-muted">Contact</p>
          <h1 className="t-h1 mt-5 max-w-xl">Let&apos;s build something worth talking about.</h1>
          <p className="mt-6 max-w-md text-lg text-muted">
            Have a brand to shape, product to design, community to grow or idea to explore?
          </p>
          <div className="mt-10 space-y-3">
            <a href={`mailto:${siteConfig.email}`} className="block hover:text-accent">
              {siteConfig.email}
            </a>
            <p className="text-muted">{siteConfig.location}</p>
          </div>
          <SocialLinks className="mt-8" />
        </div>
        <div className="lg:col-span-6">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
