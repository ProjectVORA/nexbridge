import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MousePointerClick } from "lucide-react";
import Button from "../ui/Button";
import { AnimatedText } from "../ui/AnimatedText";
import HubDiagram from "./HubDiagram";

const ease = [0.22, 1, 0.36, 1];
const fade = (delay) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease, delay } });

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // As the visitor scrolls away, copy lifts faster than the board, and the board recedes.
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -140]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.45], [1, reduce ? 1 : 0]);
  const boardScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.9]);
  const boardOpacity = useTransform(scrollYProgress, [0.4, 1], [1, reduce ? 1 : 0.3]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-slate-50 pt-[72px]" aria-labelledby="hero-title">
      {/* dotted canvas + soft light */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle,rgb(11_18_32/0.12)_1px,transparent_1.3px)] bg-[length:22px_22px] [mask-image:radial-gradient(ellipse_at_center,#000_40%,transparent_80%)]" />
      <div aria-hidden="true" className="absolute left-1/2 top-[55%] -z-10 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-400/20 blur-[120px]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-white to-transparent" />

      <div className="container-page relative">
        <motion.div style={{ y: copyY, opacity: copyOpacity }} className="pointer-events-none relative z-10 mx-auto max-w-4xl pt-12 text-center sm:pt-14">
          <motion.p {...fade(0)} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 py-1.5 pl-1.5 pr-4 text-[13px] font-medium text-slate-600 shadow-sm backdrop-blur">
            <span className="rounded-full bg-brand-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">One partner</span>
            Software · IT products · Infrastructure · Support
          </motion.p>

          <h1 id="hero-title" className="mt-6 text-[clamp(2.3rem,4.8vw,3.75rem)] font-semibold leading-[1.06] text-ink">
            <AnimatedText text="Everything your business needs to" trigger="load" delay={0.1} />{" "}
            <AnimatedText text="work smarter." trigger="load" delay={0.45}
              wordClassName="bg-gradient-to-r from-brand-600 via-brand-500 to-signal-500 bg-clip-text text-transparent" />
          </h1>

          <motion.p {...fade(0.7)} className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-slate-600">
            From intelligent business management software to IT infrastructure, hardware, security and technical support — we bring everything together to help your business operate efficiently.
          </motion.p>

          <motion.div {...fade(0.85)} className="pointer-events-auto mt-8 flex flex-wrap justify-center gap-3">
            <Button href="#solutions" size="lg" arrow>Explore Our Solutions</Button>
            <Button to="/contact" size="lg" variant="outline">Talk to Our Team</Button>
          </motion.div>
        </motion.div>

        <motion.div style={{ scale: boardScale, opacity: boardOpacity }} className="relative -mx-5 mt-8 origin-top pb-14 sm:mx-0 sm:mt-10 sm:pb-16 lg:-mt-72 lg:pb-20">
          <HubDiagram />
          <motion.p {...fade(2)} className="mt-10 flex items-center justify-center gap-2 text-[13px] text-slate-500 lg:mt-12">
            <MousePointerClick size={15} className="text-brand-500" />
            Select any tile to explore that solution
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
