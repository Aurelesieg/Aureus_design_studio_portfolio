import { getContent } from "@/lib/content";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { StatsSection } from "@/components/site/stats-section";
import { WorkSection } from "@/components/site/work-section";
import { ServicesSection } from "@/components/site/services-section";
import { WhyUsSection } from "@/components/site/why-us-section";
import { HowItWorksSection } from "@/components/site/how-it-works-section";
import { SideBySideSection } from "@/components/site/side-by-side-section";
import { FAQSection } from "@/components/site/faq-section";
import { JournalSection } from "@/components/site/journal-section";
import { ContactSection } from "@/components/site/contact-section";
import { Footer } from "@/components/site/footer";

export default async function Home() {
  const content = await getContent();

  return (
    <main id="top" className="min-h-screen overflow-x-hidden bg-bg text-text">
      <Header settings={content.settings} nav={content.nav} />
      <Hero content={content.hero} />
      <StatsSection content={content.stats} />
      <WorkSection content={content.work} />
      <ServicesSection content={content.services} />
      <WhyUsSection content={content.whyUs} />
      <HowItWorksSection content={content.howItWorks} />
      <SideBySideSection content={content.sideBySide} />
      <FAQSection content={content.faq} />
      <JournalSection content={content.journal} />
      <ContactSection content={content.contact} />
      <Footer content={content.footer} settings={content.settings} />
    </main>
  );
}
