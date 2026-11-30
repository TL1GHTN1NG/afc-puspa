import { BadgeCheck, Award } from "lucide-react";
import { ABOUT_PORTRAIT, CLIENT_NAME, WA_DEFAULT } from "../data/content";
import { Reveal, Eyebrow, GhostButton } from "./ui-bits";

const stats = [
  { value: "57", label: "Tahun Riset AFC Jepang" },
  { value: "4", label: "Pabrik Bersertifikat GMP" },
  { value: "8", label: "Paten Fungsi Terdaftar" },
  { value: "2927", label: "Kode Bursa Efek Tokyo" },
];

const About = () => (
  <section
    id="tentang-saya"
    data-testid="about-section"
    className="overflow-hidden bg-cream py-20 lg:py-28"
  >
    <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
      <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
        <div
          aria-hidden="true"
          className="absolute -left-5 -top-5 h-full w-full rounded-[3rem] rounded-bl-[6rem] border-2 border-gold/30"
        />
        <div className="relative overflow-hidden rounded-[3rem] rounded-bl-[6rem] shadow-[0_36px_80px_-30px_rgba(11,28,45,0.4)]">
          <img
            src={ABOUT_PORTRAIT}
            alt={`${CLIENT_NAME} dalam sesi konsultasi`}
            className="aspect-[4/5] w-full object-cover"
            loading="lazy"
            data-testid="about-portrait-image"
          />
        </div>
        <div className="absolute -bottom-6 right-4 flex items-center gap-3 rounded-2xl border border-gold/25 bg-white px-5 py-4 shadow-[0_20px_44px_-18px_rgba(11,28,45,0.3)] sm:right-8">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#D4AF37,#C9A84C)] text-navy-deep">
            <Award className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-navy">Mitra Resmi AFC</p>
            <p className="text-xs text-slate-soft">Level Distributor / Reseller</p>
          </div>
        </div>
      </Reveal>

      <div>
        <Reveal>
          <Eyebrow>Tentang Saya</Eyebrow>
          <h2 className="mt-4 font-serif text-3xl font-medium leading-tight tracking-tight text-navy sm:text-4xl">
            Salam hangat, saya{" "}
            <span className="italic text-gold">{CLIENT_NAME}</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 text-base leading-relaxed text-slate-soft">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tristique hendrerit porta. In maximus scelerisque ex vitae egestas. Vivamus rutrum ornare lacus, sit amet dapibus est interdum id. Integer ex nibh, facilisis eget ex in, accumsan congue dolor. Ut malesuada purus vitae."tentang"
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-soft">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tristique hendrerit porta. In maximus scelerisque ex vitae egestas. Vivamus rutrum ornare lacus, sit amet dapibus est interdum id. Integer ex nibh, facilisis eget ex in, accumsan congue dolor. Ut malesuada purus vitae."tentang"
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mt-7 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold-light px-4 py-2 text-xs font-semibold text-navy">
              <BadgeCheck className="h-4 w-4 text-gold" />
              Mitra Resmi AFC
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold-light px-4 py-2 text-xs font-semibold text-navy">
              <BadgeCheck className="h-4 w-4 text-gold" />
              Level Distributor / Reseller
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.26}>
          <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-navy/10 pt-9 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-serif text-3xl font-semibold text-navy sm:text-4xl">
                  {s.value}
                  <span className="text-gold">+</span>
                </p>
                <p className="mt-1.5 text-xs leading-snug text-slate-soft">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.32}>
          <div className="mt-10">
            <GhostButton href={WA_DEFAULT} testid="about-contact-button" external>
              Kenalan dulu via WhatsApp
            </GhostButton>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default About;
