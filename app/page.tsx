import { getContent } from "@/lib/content";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { StatsSection } from "@/components/site/stats-section";
import { WorkSection } from "@/components/site/work-section";
import { ServicesSection } from "@/components/site/services-section";

export default function Home() {
  const content = getContent();

  return (
    <main className="min-h-screen overflow-x-hidden bg-bg text-text">
      <Header settings={content.settings} nav={content.nav} />
      <Hero content={content.hero} />
      <StatsSection content={content.stats} />
      <WorkSection content={content.work} />
      <ServicesSection content={content.services} />
      {/* placeholder — étape 3c */}
      <section id="why-us" className="min-h-24" />
      <section id="contact" className="min-h-24" />
    </main>
  );
}
