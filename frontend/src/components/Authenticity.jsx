import { ScanLine, SearchCheck, Store } from "lucide-react";
import { authSteps, waLink } from "../data/content";
import { Reveal, Eyebrow, GoldButton, WaIcon } from "./ui-bits";

const stepIcons = [ScanLine, SearchCheck, Store];

const Authenticity = () => (
  <section
    id="keaslian"
    data-testid="authenticity-section"
    className="relative overflow-hidden bg-navy py-20 lg:py-28"
  >
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -left-10 bottom-0 select-none font-mincho text-[14rem] leading-none text-white/[0.035]"
    >
      本物
    </span>
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
    />

    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <Reveal className="mx-auto mb-14 max-w-2xl text-center">
        <Eyebrow dark>Keaslian Produk</Eyebrow>
        <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
          Kemasan Bisa Ditiru,{" "}
          <span className="bg-[linear-gradient(120deg,#D4AF37,#C9A84C)] bg-clip-text italic text-transparent">
            Data BPOM Tidak
          </span>
        </h2>
        <p className="mt-4 text-base leading-relaxed text-white/60">
          Anda bisa memeriksa keaslian produk sendiri dalam beberapa menit —
          inilah tiga langkahnya.
        </p>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-3">
        {authSteps.map((s, i) => {
          const Icon = stepIcons[i];
          return (
            <Reveal key={s.title} delay={i * 0.12}>
              <div
                data-testid={`auth-step-${i + 1}`}
                className="group relative h-full rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition-[transform,border-color,background-color] duration-500 hover:-translate-y-1.5 hover:border-gold/40 hover:bg-white/[0.07]"
              >
                <span className="absolute right-6 top-6 font-serif text-5xl font-semibold text-gold/15">
                  0{i + 1}
                </span>
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#D4AF37,#C9A84C)] text-navy-deep">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-serif text-xl font-semibold text-white">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/60">
                  {s.text}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.2} className="mt-12 text-center">
        <p className="mb-5 font-serif text-xl italic text-cream/85">
          Ragu dengan kemasan yang Anda terima?
        </p>
        <GoldButton
          href={waLink(
            "Halo Bu Puspa, saya ingin mengirim foto kemasan produk AFC untuk dibantu verifikasi keasliannya."
          )}
          testid="verify-authenticity-whatsapp-button"
        >
          <WaIcon className="h-4 w-4" />
          Kirim Foto Kemasan, Saya Bantu Verifikasi
        </GoldButton>
      </Reveal>
    </div>
  </section>
);

export default Authenticity;
