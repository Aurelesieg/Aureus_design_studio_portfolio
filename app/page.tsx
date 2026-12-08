import { getContent } from "@/lib/content";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";

export default function Home() {
  const content = getContent();

  return (
    <main className="bg-bg text-text min-h-screen overflow-x-hidden">
      <Header settings={content.settings} nav={content.nav} />
      <Hero content={content.hero} />
      {/* placeholder — étape 3b/3c */}
      <section id="work" className="min-h-24" />
      <section id="services" className="min-h-24" />
      <section id="why-us" className="min-h-24" />
      <section id="contact" className="min-h-24" />
    </main>
  );
}
