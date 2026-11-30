import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, WA_DEFAULT, BRAND_TITLE, CLIENT_NAME } from "../data/content";
import { WaIcon } from "./ui-bits";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        scrolled
          ? "bg-cream-surface/85 shadow-[0_10px_40px_-18px_rgba(11,28,45,0.25)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#beranda" data-testid="navbar-brand-logo" className="flex items-center gap-3">
          <img src="/afc.png" alt="Logo AFC" className="h-10 w-10 object-contain" />
          <span className="leading-tight">
            <span className="block font-serif text-base font-semibold tracking-tight text-navy">
              {BRAND_TITLE}
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-gold">
              {CLIENT_NAME}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={l.testid}
              className="relative text-sm font-medium text-navy/75 transition-colors duration-300 hover:text-navy after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-gold after:transition-[width] after:duration-300 hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={WA_DEFAULT}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="nav-cta-whatsapp-button"
            className="hidden items-center gap-2 rounded-full bg-[linear-gradient(135deg,#D4AF37,#C9A84C_55%,#B89230)] px-5 py-2.5 text-sm font-semibold text-navy-deep shadow-[0_8px_24px_-8px_rgba(201,168,76,0.7)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-8px_rgba(201,168,76,0.9)] sm:inline-flex"
          >
            <WaIcon className="h-4 w-4" />
            WhatsApp
          </a>
          <button
            data-testid="nav-mobile-menu-button"
            onClick={() => setOpen(!open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/10 bg-white/80 text-navy lg:hidden"
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-navy/8 bg-cream-surface/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-5">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  data-testid={`${l.testid}-mobile`}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-base font-medium text-navy/80 transition-colors hover:bg-gold-light hover:text-navy"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={WA_DEFAULT}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="nav-cta-whatsapp-button-mobile"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#D4AF37,#C9A84C_55%,#B89230)] px-5 py-3.5 text-sm font-semibold text-navy-deep"
              >
                <WaIcon className="h-4 w-4" />
                Konsultasi via WhatsApp
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
