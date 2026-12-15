import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

/**
 * Reveals text word by word (rise + un-blur).
 * trigger="view" animates when scrolled into view, "load" on mount.
 * Wrap in a heading element; words stay real text for SEO and screen readers.
 */
export function AnimatedText({ text, trigger = "view", delay = 0, stagger = 0.045, className = "", wordClassName = "" }) {
  const words = String(text).split(" ");
  const play = trigger === "load" ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "-60px" } };
  return (
    <motion.span
      className={className}
      initial="hidden"
      {...play}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {words.map((w, i) => (
        <span key={i}>
          <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            <motion.span
              className={`inline-block will-change-transform ${wordClassName}`}
              variants={{
                hidden: { y: "0.55em", opacity: 0, filter: "blur(8px)" },
                show: { y: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 0.75, ease } },
              }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </motion.span>
  );
}

function ScrollWord({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  const y = useTransform(progress, range, [6, 0]);
  return <motion.span style={{ opacity, y }} className="inline-block">{children}</motion.span>;
}

/**
 * Scroll-linked reading effect: each word brightens as the paragraph
 * moves through the viewport. `highlight` words get the accent colour.
 */
export function ScrollRevealText({ text, highlight = [], className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        const clean = w.replace(/[^\w-]/g, "").toLowerCase();
        return (
          <span key={i}>
            <ScrollWord progress={scrollYProgress} range={[start, end]}>
              <span className={highlight.includes(clean) ? "bg-gradient-to-r from-brand-600 to-signal-500 bg-clip-text text-transparent" : ""}>{w}</span>
            </ScrollWord>
            {i < words.length - 1 && " "}
          </span>
        );
      })}
    </p>
  );
}
