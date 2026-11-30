import { ShieldCheck, Leaf } from "lucide-react";
import { products, waLink } from "../data/content";
import { Reveal, Eyebrow, WaIcon } from "./ui-bits";

const ProductCard = ({ p, index }) => (
  <Reveal delay={index * 0.1}>
    <article
      data-testid={p.testid}
      className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-navy/8 bg-white shadow-[0_20px_50px_-24px_rgba(11,28,45,0.18)] transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-2 hover:border-gold/40 hover:shadow-[0_36px_70px_-24px_rgba(201,168,76,0.4)]"
    >
      <div className="relative overflow-hidden">
        <img
          src={p.image}
          alt={`Kemasan ${p.name}`}
          className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(11,28,45,0.25))]" />
        <span className="absolute left-4 top-4 rounded-full bg-navy/85 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold backdrop-blur">
          {p.tier}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
          {p.spec}
        </p>
        <h3 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-navy">
          {p.name}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-soft">
          {p.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold-light px-3 py-1.5 text-[11px] font-semibold text-navy">
            <ShieldCheck className="h-3.5 w-3.5 text-gold" />
            {p.bpom}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-navy/10 bg-cream px-3 py-1.5 text-[11px] font-semibold text-navy/70">
            <Leaf className="h-3.5 w-3.5 text-gold" />
            Halal
          </span>
        </div>

        <div className="mt-5 flex items-end justify-between border-t border-navy/8 pt-5">
          <div>
            <p className="font-serif text-[1.65rem] font-semibold leading-none text-navy">
              {p.price}
            </p>
            <p className="mt-1 text-[11px] text-slate-soft">{p.unit}</p>
          </div>
        </div>

        <a
          href={waLink(`Halo Bu Puspa, saya ingin memesan ${p.name} (${p.price}).`)}
          target="_blank"
          rel="noopener noreferrer"
          data-testid={`order-whatsapp-button-${p.id}`}
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#D4AF37,#C9A84C_55%,#B89230)] px-5 py-3 text-sm font-semibold text-navy-deep shadow-[0_10px_26px_-10px_rgba(201,168,76,0.7)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-10px_rgba(201,168,76,0.9)]"
        >
          <WaIcon className="h-4 w-4" />
          Order via WhatsApp
        </a>
      </div>
    </article>
  </Reveal>
);

const Products = () => (
  <section id="produk" data-testid="products-section" className="bg-cream py-20 lg:py-28">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <Reveal className="mx-auto mb-14 max-w-2xl text-center lg:mb-20">
        <Eyebrow>Katalog Resmi</Eyebrow>
        <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-navy sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
          Empat Produk, Satu{" "}
          <span className="italic text-gold">Standar Jepang</span>
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-soft">
          Harga di bawah adalah pricelist resmi nasional yang berlaku sampai 13
          Desember 2026 — sama di seluruh Indonesia.
        </p>
      </Reveal>

      <div className="grid gap-7 sm:grid-cols-2 xl:grid-cols-4">
        {products.map((p, i) => (
          <ProductCard key={p.id} p={p} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default Products;
