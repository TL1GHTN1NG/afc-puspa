import { orderSteps, WA_DEFAULT } from "../data/content";
import { Reveal, Eyebrow, GoldButton, WaIcon } from "./ui-bits";

const OrderSteps = () => (
  <section
    id="cara-order"
    data-testid="order-steps-section"
    className="bg-cream-surface py-20 lg:py-28"
  >
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <Reveal className="mx-auto mb-14 max-w-2xl text-center">
        <Eyebrow>Cara Order</Eyebrow>
        <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-navy sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
          Empat Langkah <span className="italic text-gold">Sederhana</span>
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-soft">
          Mulai dari percakapan sederhana — tanpa akun, tanpa keranjang, langsung
          terhubung dengan saya.
        </p>
      </Reveal>

      <div className="relative grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <div
          aria-hidden="true"
          className="absolute left-0 right-0 top-10 hidden border-t-2 border-dashed border-gold/30 xl:block"
        />
        {orderSteps.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.1}>
            <div
              data-testid={`order-step-${i + 1}`}
              className="group relative h-full rounded-3xl border border-navy/8 bg-white p-7 shadow-[0_16px_40px_-24px_rgba(11,28,45,0.2)] transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:border-gold/40"
            >
              <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-navy font-serif text-xl font-semibold text-gold transition-[background,color] duration-500 group-hover:bg-[linear-gradient(135deg,#D4AF37,#C9A84C)] group-hover:text-navy-deep">
                {i + 1}
              </span>
              <h3 className="mt-6 font-serif text-lg font-semibold text-navy">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-soft">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.25} className="mt-12 text-center">
        <GoldButton href={WA_DEFAULT} testid="order-steps-cta-button">
          <WaIcon className="h-4 w-4" />
          Mulai Order Sekarang
        </GoldButton>
      </Reveal>
    </div>
  </section>
);

export default OrderSteps;
