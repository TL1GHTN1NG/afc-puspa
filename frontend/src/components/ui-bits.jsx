import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export const LogoMark = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <circle cx="24" cy="24" r="21" stroke="#C9A84C" strokeWidth="2.5" />
    <circle cx="24" cy="24" r="16.5" stroke="#C9A84C" strokeWidth="1" opacity="0.45" />
    <path
      d="M24 33c0-8 0-12-7-16 3 8 4 12 7 16zm0 0c0-8 0-12 7-16-3 8-4 12-7 16z"
      fill="#C9A84C"
    />
    <path d="M24 33v-6" stroke="#0B1C2D" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const Eyebrow = ({ children, dark = false }) => (
  <span
    className={`inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] ${
      dark ? "text-gold" : "text-gold"
    }`}
  >
    <span className="h-px w-8 bg-gold/70" />
    {children}
    <span className="h-px w-8 bg-gold/70" />
  </span>
);

export const Reveal = ({ children, delay = 0, className = "", y = 36 }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export const GoldButton = ({
  href,
  children,
  className = "",
  testid,
  external = true,
}) => (
  <a
    href={href}
    data-testid={testid}
    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    className={`group inline-flex items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(135deg,#D4AF37_0%,#C9A84C_50%,#B89230_100%)] px-7 py-3.5 text-sm font-semibold text-navy-deep shadow-[0_10px_30px_-10px_rgba(201,168,76,0.7)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_44px_-10px_rgba(201,168,76,0.85)] ${className}`}
  >
    {children}
    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
  </a>
);

export const GhostButton = ({ href, children, className = "", testid }) => (
  <a
    href={href}
    data-testid={testid}
    className={`group inline-flex items-center justify-center gap-2.5 rounded-full border border-navy/15 bg-white/70 px-7 py-3.5 text-sm font-semibold text-navy backdrop-blur transition-[transform,background-color,border-color] duration-300 hover:-translate-y-0.5 hover:border-gold/50 hover:bg-gold-light ${className}`}
  >
    {children}
  </a>
);

export const WaIcon = ({ className = "h-4 w-4" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.25-.64.8-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29z" />
  </svg>
);
