import { marqueeItems } from "../data/content";

const Marquee = () => (
  <div
    data-testid="editorial-marquee"
    className="relative overflow-hidden border-y border-gold/20 bg-navy py-5"
  >
    <div className="flex w-max animate-marquee items-center gap-10">
      {[...marqueeItems, ...marqueeItems].map((item, i) => (
        <span key={i} className="flex items-center gap-10 whitespace-nowrap">
          <span className="font-serif text-lg italic tracking-wide text-cream/90">
            {item}
          </span>
          <span className="font-mincho text-sm text-gold">✦</span>
        </span>
      ))}
    </div>
  </div>
);

export default Marquee;
