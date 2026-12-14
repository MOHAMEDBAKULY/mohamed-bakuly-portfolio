import Link from "next/link";
import { footerNav, siteConfig } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SocialLinks } from "@/components/navigation/SocialLinks";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-16 md:py-20">
      <Container>
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="t-label">{siteConfig.name}</p>
            <ul className="mt-6 space-y-1 text-muted">
              {siteConfig.disciplines.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="t-small mt-8 text-muted">Nairobi · Kenya</p>
          </div>

          <nav className="md:col-span-3" aria-label="Footer">
            <p className="t-label mb-5">Navigate</p>
            <ul className="space-y-2">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="t-small rounded-[var(--radius-sm)] text-muted hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.cvHref}
                  download
                  className="t-small rounded-[var(--radius-sm)] text-muted hover:text-foreground"
                >
                  Download CV
                </a>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-4 md:justify-self-end">
            <p className="t-label mb-5">Elsewhere</p>
            <SocialLinks />
            <a
              href={`mailto:${siteConfig.email}`}
              className="t-small mt-6 block text-muted hover:text-foreground"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-border pt-8 text-muted md:flex-row md:items-center md:justify-between">
          <p className="t-small">© 2026 {siteConfig.name}</p>
          <p className="t-small">Designed & built by {siteConfig.name}.</p>
        </div>
      </Container>
    </footer>
  );
}
