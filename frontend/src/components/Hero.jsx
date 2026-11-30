import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ShieldCheck, Sparkles, BadgeDollarSign } from "lucide-react";
import {
  HERO_PORTRAIT,
  WA_DEFAULT,
  trustChips,
  CLIENT_NAME,
} from "../data/content";
import { GoldButton, GhostButton, Eyebrow, WaIcon } from "./ui-bits";

const MaskedLine = ({ children, delay = 0 }) => (
  <span className="block overflow-hidden pb-1">
    <motion.span
      className="block"
      initial={{ y: "112%" }}
      animate={{ y: 0 }}
      transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.span>
  </span>
);

const FloatBadge = ({ icon, title, sub, className, duration = 5, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: 1.1 + delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    className={`absolute z-20 ${className}`}
  >
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
      className="flex items-center gap-3 rounded-2xl border border-white/60 bg-white/85 px-4 py-3 shadow-[0_18px_40px_-16px_rgba(11,28,45,0.3)] backdrop-blur-xl"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-light text-gold">
        {icon}
      </span>
      <span>
        <span className="block text-[13px] font-semibold leading-tight text-navy">{title}</span>
        <span className="block text-[11px] text-slate-soft">{sub}</span>
      </span>
    </motion.div>
  </motion.div>
);

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yPortrait = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const yKanji = useTransform(scrollYProgress, [0, 1], [0, -70]);

  return (
    <section
      id="beranda"
      ref={ref}
      data-testid="hero-section"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_85%_12%,rgba(201,168,76,0.14)_0%,rgba(248,245,240,0.7)_42%,#FDFBF7_100%)] pt-32 pb-20 lg:pt-40 lg:pb-28"
    >
      <motion.img
  src="/afc.png"
  alt=""
  style={{ y: yKanji }}
  aria-hidden="true"
  className="pointer-events-none absolute -right-6 top-24 w-80 select-none opacity-20"
/>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-gold/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-white/70 px-4 py-2 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-navy/80">
              Mitra Resmi AFC
            </span>
          </motion.div>

          <h1 className="font-serif text-4xl font-medium leading-[1.1] tracking-tight text-navy sm:text-5xl lg:text-[3.9rem]">
            <MaskedLine delay={0.3}>Warisan Wellness</MaskedLine>
            <MaskedLine delay={0.42}>
              <span className="bg-[linear-gradient(120deg,#B89230,#D4AF37_55%,#C9A84C)] bg-clip-text italic text-transparent">
                Jepang
              </span>{" "}
              untuk Vitalitas
            </MaskedLine>
            <MaskedLine delay={0.54}>Harian Anda</MaskedLine>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-slate-soft sm:text-lg"
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque tortor arcu, rutrum eu mollis in, iaculis vitae felis. Quisque eu enim metus. Donec ut lacinia risus. In eu facilisis lectus. Mauris dapibus, lacus.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <GoldButton href={WA_DEFAULT} testid="hero-primary-cta-button">
              <WaIcon className="h-4 w-4" />
              Konsultasi via WhatsApp
            </GoldButton>
            <GhostButton href="#produk" testid="hero-secondary-cta-button">
              Lihat Produk
            </GhostButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.15 }}
            className="mt-10 flex flex-wrap gap-x-5 gap-y-2"
          >
            {trustChips.map((c) => (
              <span key={c} className="flex items-center gap-1.5 text-xs font-medium text-navy/60">
                <span className="h-1 w-1 rounded-full bg-gold" />
                {c}
              </span>
            ))}
          </motion.div>
        </div>

        <motion.div style={{ y: yPortrait }} className="relative mx-auto w-full max-w-md lg:max-w-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 -rotate-3 rounded-[3rem] bg-[linear-gradient(160deg,#0B1C2D,#162E47)] opacity-[0.07]"
            />
            <div className="relative overflow-hidden rounded-[3rem] rounded-tr-[7rem] border border-gold/25 shadow-[0_40px_90px_-30px_rgba(11,28,45,0.4)]">
              <img
                src={HERO_PORTRAIT}
                alt={`${CLIENT_NAME} — AFC Official Partner & Wellness Consultant`}
                className="aspect-[4/5] w-full object-cover"
                data-testid="hero-portrait-image"
              />
              <div className="absolute inset-0 bg-[linear-gradient(200deg,rgba(201,168,76,0.12),transparent_45%)]" />
            </div>
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -right-4 h-28 w-28 rounded-full border-2 border-dashed border-gold/40"
            />
          </motion.div>

          <FloatBadge
            icon={<ShieldCheck className="h-4 w-4" />}
            title="Mitra Resmi AFC"
            sub="Distributor Terverifikasi"
            className="-left-3 top-10 sm:-left-8"
            duration={5.5}
          />
          <FloatBadge
            icon={<Sparkles className="h-4 w-4" />}
            title="57 Tahun Riset Jepang"
            sub="Sejak 1969 · Shizuoka"
            className="-right-2 top-1/2 sm:-right-6"
            duration={6.5}
            delay={0.8}
          />
          <FloatBadge
            icon={<BadgeDollarSign className="h-4 w-4" />}
            title="Harga Resmi Nasional"
            sub="Sama di seluruh Indonesia"
            className="bottom-8 left-4 sm:-left-4"
            duration={5}
            delay={1.6}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
