import { motion } from "framer-motion";
import { WA_DEFAULT } from "../data/content";
import { WaIcon } from "./ui-bits";

const FloatingWhatsApp = () => (
  <motion.a
    href={WA_DEFAULT}
    target="_blank"
    rel="noopener noreferrer"
    data-testid="floating-whatsapp-widget"
    initial={{ opacity: 0, scale: 0, y: 30 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ delay: 1.8, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    whileHover={{ scale: 1.06 }}
    whileTap={{ scale: 0.94 }}
    className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-[#25D366] py-2.5 pl-3 pr-5 shadow-[0_16px_40px_-12px_rgba(37,211,102,0.7)]"
    aria-label="Chat WhatsApp"
  >
    <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white">
      <span className="absolute inset-0 animate-ping rounded-full bg-white/25" />
      <WaIcon className="relative h-5 w-5" />
    </span>
    <span className="leading-tight">
      <span className="block text-[13px] font-bold text-white">Chat Bu Puspa</span>
      <span className="block text-[10px] text-white/85">Online · balas cepat</span>
    </span>
  </motion.a>
);

export default FloatingWhatsApp;
