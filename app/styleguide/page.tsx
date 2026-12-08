import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";

export default function StyleguidePage() {
  return (
    <main className="bg-bg text-text min-h-screen overflow-x-hidden px-5 py-16">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-16">
        <header className="flex flex-col gap-4">
          <p className="text-text-muted text-sm">Temporary style guide — removed at step 3.</p>
          <Heading level={1} text="Design system" />
        </header>

        <section className="flex flex-col items-start gap-5" aria-labelledby="buttons-title">
          <h2 id="buttons-title" className="text-2xl">Buttons</h2>
          <div className="flex flex-wrap items-center gap-4">
            <Button arrow>Primary with arrow</Button>
            <Button>Primary without arrow</Button>
            <Button variant="outline" arrow>Outline button</Button>
          </div>
        </section>

        <section className="flex flex-col items-start gap-5" aria-labelledby="eyebrow-title">
          <h2 id="eyebrow-title" className="text-2xl">Eyebrow</h2>
          <Eyebrow>A CREATIVE DUO — SINCE 2011</Eyebrow>
        </section>

        <section className="flex flex-col items-start gap-5" aria-labelledby="heading-title">
          <h2 id="heading-title" className="text-2xl">Headings</h2>
          <Heading level={1} text="Brands built on *structure*. Design made to *last*." />
          <Heading level={2} text="Brands built on *structure*. Design made to *last*." />
        </section>

        <section className="flex flex-col items-start gap-5" aria-labelledby="card-title">
          <h2 id="card-title" className="text-2xl">Card</h2>
          <Card className="w-full max-w-xl">
            <Heading level={3} text="Built with *intention*." className="text-3xl sm:text-4xl md:text-4xl" />
            <p className="mt-4 text-text-muted">A reusable card surface using the Aureus color and border tokens.</p>
          </Card>
        </section>

        <section className="flex flex-col items-start gap-5" aria-labelledby="chips-title">
          <h2 id="chips-title" className="text-2xl">Chips</h2>
          <div className="flex flex-wrap gap-3">
            <Chip label="Studio" icon="Grid" active href="#studio" />
            <Chip label="Work" icon="Diamond" href="#work" />
            <Chip label="Services" icon="Sparkle" href="#services" />
          </div>
        </section>

        <Section
          eyebrow="A CREATIVE DUO — SINCE 2011"
          title="Thoughtful design, *built to last*."
          subtitle="An example section demonstrating the shared layout, hierarchy and spacing."
        >
          {null}
        </Section>
      </div>
    </main>
  );
}
