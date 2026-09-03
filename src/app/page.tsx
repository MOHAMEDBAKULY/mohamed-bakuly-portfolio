import { AboutPreview } from "@/components/about/AboutPreview";
import { AiSection } from "@/components/about/AiSection";
import { Community } from "@/components/about/Community";
import { Capabilities } from "@/components/capabilities/Capabilities";
import { ContactCta } from "@/components/contact/ContactCta";
import { Hero } from "@/components/hero/Hero";
import { Introduction } from "@/components/hero/Introduction";
import { Impact } from "@/components/impact/Impact";
import { Process } from "@/components/process/Process";
import { SelectedWork } from "@/components/projects/SelectedWork";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <SelectedWork />
      <Impact />
      <Process />
      <Capabilities />
      <AboutPreview />
      <Community />
      <AiSection />
      <ContactCta />
    </>
  );
}
