import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import { faqs } from "../data/content";
import { Reveal, Eyebrow } from "./ui-bits";

const Faq = () => (
  <section id="faq" data-testid="faq-section" className="bg-cream-surface py-20 lg:py-28">
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
      <Reveal className="mb-12 text-center">
        <Eyebrow>Pertanyaan Umum</Eyebrow>
        <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-navy sm:text-4xl">
          Sering <span className="italic text-gold">Ditanyakan</span>
        </h2>
      </Reveal>

      <Reveal delay={0.1}>
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              data-testid="faq-accordion-item"
              className="rounded-2xl border border-navy/8 bg-white px-6 shadow-[0_12px_32px_-22px_rgba(11,28,45,0.25)] transition-colors data-[state=open]:border-gold/40"
            >
              <AccordionTrigger className="py-5 text-left font-serif text-lg font-semibold text-navy hover:no-underline [&[data-state=open]>svg]:text-gold">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-sm leading-relaxed text-slate-soft">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </div>
  </section>
);

export default Faq;
