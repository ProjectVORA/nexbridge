import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";

import Header from "./Header";
import Footer from "./Footer";

function PageFallback() {
  return (
    <div className="grid min-h-[70vh] place-items-center bg-navy-900" role="status" aria-live="polite">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-white/15 border-t-signal-400" />
      <span className="sr-only">Loading page…</span>
    </div>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-brand-600 via-brand-400 to-signal-400"
    />
  );
}

export default function Layout() {
  const location = useLocation();

  // Scroll to top on page change, or to the hash target if present.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    if (!location.hash) return;
    // Lazy-loaded pages may not be in the DOM yet, so retry briefly.
    const id = decodeURIComponent(location.hash.slice(1));
    let tries = 0;
    let timer;
    const seek = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      else if (tries++ < 20) timer = setTimeout(seek, 100);
    };
    timer = setTimeout(seek, 50);
    return () => clearTimeout(timer);
  }, [location.pathname, location.hash]);

  return (
    <>
      <ScrollProgress />
      <Header />
      <motion.main
        id="main"
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </motion.main>
      <Footer />
    </>
  );
}
