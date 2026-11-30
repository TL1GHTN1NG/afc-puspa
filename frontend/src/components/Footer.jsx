import { WA_DEFAULT, BRAND_TITLE, CLIENT_NAME, navLinks } from "../data/content";
import { Reveal, GoldButton, LogoMark, WaIcon } from "./ui-bits";

const Footer = () => (
  <>
    <section data-testid="cta-banner-section" className="bg-cream-surface px-4 pb-20 sm:px-6 lg:px-8">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[linear-gradient(135deg,#0B1C2D,#162E47)] px-6 py-16 text-center sm:px-12 lg:py-20">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-10 select-none font-mincho text-[12rem] leading-none text-white/[0.04]"
          >
            美
          </span>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 -bottom-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl"
          />
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
            Langkah Berikutnya
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
            Mulai dari Percakapan{" "}
            <span className="bg-[linear-gradient(120deg,#D4AF37,#C9A84C)] bg-clip-text italic text-transparent">
              Sederhana
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/60">
            Ceritakan kebutuhan Anda — saya bantu memilihkan produk yang sesuai,
            menjelaskan cara konsumsi, dan memastikan Anda mendapatkan produk
            resmi dengan harga resmi.
          </p>
          <div className="mt-9 flex flex-col items-center gap-4">
            <GoldButton href={WA_DEFAULT} testid="cta-banner-whatsapp-button">
              <WaIcon className="h-4 w-4" />
              Konsultasi via WhatsApp
            </GoldButton>
            <p className="flex items-center gap-2 text-xs text-white/50">
              <span className="relative flex h-2 w-2">
                <span className="absolute h-full w-full animate-ping rounded-full bg-[#25D366] opacity-60" />
                <span className="relative h-2 w-2 rounded-full bg-[#25D366]" />
              </span>
              InsyaAllah Online setiap hari
            </p>
          </div>
        </div>
      </Reveal>
    </section>

    <footer data-testid="footer-section" className="bg-navy-deep py-14 text-white/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <LogoMark className="h-10 w-10" />
              <span className="leading-tight">
                <span className="block font-serif text-base font-semibold text-white">
                  {BRAND_TITLE}
                </span>
                <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-gold">
                  {CLIENT_NAME}
                </span>
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              Mitra resmi AFC Indonesia untuk produk wellness AFC Jepang. Harga
              resmi nasional, NIE BPOM terverifikasi, konsultasi personal.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Navigasi
            </p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm transition-colors duration-300 hover:text-gold"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Kontak
            </p>
            <a
              href={WA_DEFAULT}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-whatsapp-link"
              className="mt-4 inline-flex items-center gap-2 text-sm transition-colors duration-300 hover:text-gold"
            >
              <WaIcon className="h-4 w-4 text-gold" />
              +62 813-2187-5395
            </a>
            <p className="mt-3 text-sm">Melayani seluruh Indonesia</p>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-7">
          <p className="text-xs leading-relaxed text-white/40">
            Disclaimer: SOP Subarashi, Utsukushhii, dan Hikari adalah pangan
            olahan — bukan obat — yang berperan melengkapi kebutuhan nutrisi
            sebagai bagian dari pola hidup sehat. Hasil dapat berbeda pada tiap
            individu. Konsultasikan dengan tenaga kesehatan bila Anda memiliki
            kondisi medis tertentu.
          </p>
          <p className="mt-4 text-xs text-white/40">
            © {new Date().getFullYear()} {BRAND_TITLE} — {CLIENT_NAME}. Konten
            produk mengacu pada informasi resmi afc-indo.com.
          </p>
        </div>
      </div>
    </footer>
  </>
);

export default Footer;
