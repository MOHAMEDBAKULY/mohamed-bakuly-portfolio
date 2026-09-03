import { siteConfig } from "@/data/site";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SocialLinks } from "@/components/navigation/SocialLinks";

export function ContactCta() {
  return (
    <Section className="border-t border-border">
      <Reveal>
        <h2 className="t-h1 max-w-3xl text-balance">
          Let&apos;s build something worth talking about.
        </h2>
        <p className="mt-6 max-w-xl text-lg text-muted">
          Have a brand to shape, product to design, community to grow or idea to explore?
        </p>
        <ArrowLink href="/contact" className="mt-8 text-base">
          Let&apos;s talk
        </ArrowLink>
        <div className="mt-12 space-y-3">
          <a href={`mailto:${siteConfig.email}`} className="block hover:text-accent">
            {siteConfig.email}
          </a>
          <p className="text-muted">{siteConfig.location}</p>
          <SocialLinks className="pt-4" />
        </div>
      </Reveal>
    </Section>
  );
}
