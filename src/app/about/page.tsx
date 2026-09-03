import { education } from "@/data/experience";
import { siteConfig } from "@/data/site";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Section } from "@/components/ui/Section";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "About",
  description:
    "Mohamed Bakuly is a Nairobi-based multidisciplinary designer working across graphic design, brand, UX/UI, AI and community.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Section className="pt-16 md:pt-24">
        <p className="t-label text-muted">About</p>
        <h1 className="t-h1 mt-5 max-w-3xl">Designer. Builder. Student of people.</h1>
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="max-w-xl space-y-6 text-lg text-muted lg:col-span-7">
            <p>
              I&apos;m Mohamed Bakuly, a multidisciplinary designer and community builder based in
              Nairobi, Kenya.
            </p>
            <p>
              My work spans graphic design, brand identity, UX/UI, digital experiences and
              community building.
            </p>
            <p>
              My background in Information Technology gives me a technical foundation, while
              studying Psychology at the University of Nairobi has deepened my interest in people
              — how we think, behave and interact with technology.
            </p>
            <p>I&apos;m interested in the space where those disciplines meet.</p>
            <p>
              The result is work that isn&apos;t only designed to look good, but designed to
              communicate, function and connect.
            </p>
          </div>
          <aside className="lg:col-span-5">
            <p className="t-label text-muted">Currently</p>
            <ul className="mt-5 space-y-4">
              {siteConfig.disciplines.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-8 text-muted">{siteConfig.location}</p>
            <ArrowLink href="/experience" className="mt-8">
              Experience & education
            </ArrowLink>
          </aside>
        </div>
      </Section>

      <Section className="border-t border-border">
        <h2 className="t-h2 mb-10">Education</h2>
        <div className="grid gap-8 md:grid-cols-2">
          {education.map((item) => (
            <div key={item.programme} className="border-t border-border pt-6">
              <p className="t-label text-muted">{item.period}</p>
              <p className="t-h3 mt-3">{item.institution}</p>
              <p className="mt-2 text-muted">{item.programme}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
