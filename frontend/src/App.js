import { useEffect, useState } from "react";
import Lenis from "lenis";
import { motion, AnimatePresence } from "framer-motion";
import "@/App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Products from "./components/Products";
import WhyChoose from "./components/WhyChoose";
import Authenticity from "./components/Authenticity";
import About from "./components/About";
import OrderSteps from "./components/OrderSteps";
import Testimonials from "./components/Testimonials";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import { LogoMark } from "./components/ui-bits";

const Loader = () => (
  <motion.div
    data-testid="app-loader"
    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy-deep"
    exit={{ y: "-100%" }}
    transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
  >
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <LogoMark className="h-16 w-16" />
    </motion.div>
    <motion.p
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.7 }}
      className="mt-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold"
    >
      AFC Official Partner
    </motion.p>
  </motion.div>
);

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: true });
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const t = setTimeout(() => setLoading(false), 1400);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      clearTimeout(t);
    };
  }, []);

  return (
    <div className="min-h-screen bg-cream-surface font-sans text-navy antialiased">
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Products />
        <WhyChoose />
        <Authenticity />
        <About />
        <OrderSteps />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
