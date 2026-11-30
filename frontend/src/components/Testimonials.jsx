import { Quote, MapPin } from "lucide-react";
import { testimonials } from "../data/content";
import { Reveal, Eyebrow } from "./ui-bits";

const Testimonials = () => (
  <section data-testid="testimonials-section" className="bg-cream py-20 lg:py-28">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <Reveal className="mx-auto mb-14 max-w-2xl text-center">
        <Eyebrow>Testimoni Layanan</Eyebrow>
        <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-navy sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
          Pengalaman Berbelanja{" "}
          <span className="italic text-gold">Bersama Saya</span>
        </h2>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.12}>
            <figure
              data-testid={`testimonial-card-${i + 1}`}
              className="flex h-full flex-col rounded-3xl border border-navy/8 bg-white p-7 shadow-[0_18px_44px_-26px_rgba(11,28,45,0.25)] transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:border-gold/40"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold-light text-gold">
                <Quote className="h-5 w-5" />
              </span>
              <blockquote className="mt-5 flex-1 font-serif text-lg italic leading-relaxed text-navy/85">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-navy/8 pt-5">
                <p className="text-sm font-semibold text-navy">{t.name}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-soft">
                  <MapPin className="h-3.5 w-3.5 text-gold" />
                  {t.meta}
                </p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
