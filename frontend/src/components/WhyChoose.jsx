import {
  ShieldCheck,
  BadgeCheck,
  HeartHandshake,
  PackageCheck,
  MessagesSquare,
} from "lucide-react";
import { whyItems } from "../data/content";
import { Reveal, Eyebrow } from "./ui-bits";

const icons = { ShieldCheck, BadgeCheck, HeartHandshake, PackageCheck, MessagesSquare };

const WhyChoose = () => (
  <section data-testid="why-choose-section" className="bg-cream-surface py-20 lg:py-28">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <Reveal>
          <Eyebrow>Mengapa Memilih Saya</Eyebrow>
          <h2 className="mt-4 font-serif text-3xl font-medium leading-tight tracking-tight text-navy sm:text-4xl">
            Bukan Sekadar Menjual,{" "}
            <span className="italic text-gold">Tapi Mendampingi</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-soft">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tristique hendrerit porta. In maximus scelerisque ex vitae egestas. Vivamus rutrum ornare lacus, sit amet dapibus est interdum id. Integer ex nibh, facilisis eget ex in, accumsan congue dolor. Ut malesuada purus vitae."mengapa"
          </p>
          <div
            aria-hidden="true"
            className="mt-8 hidden font-mincho text-8xl leading-none text-gold/20 lg:block"
          >
            真心
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {whyItems.map((item, i) => {
            const Icon = icons[item.icon];
            return (
              <Reveal
                key={item.title}
                delay={i * 0.08}
                className={i === 0 ? "sm:col-span-2" : ""}
              >
                <div
                  data-testid={`why-card-${i + 1}`}
                  className="group flex h-full items-start gap-5 rounded-3xl border border-navy/8 bg-white p-6 shadow-[0_16px_40px_-24px_rgba(11,28,45,0.2)] transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-[0_28px_56px_-24px_rgba(201,168,76,0.45)]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-gold transition-colors duration-500 group-hover:bg-[linear-gradient(135deg,#D4AF37,#C9A84C)] group-hover:text-navy-deep">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-soft">
                      {item.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);

export default WhyChoose;
