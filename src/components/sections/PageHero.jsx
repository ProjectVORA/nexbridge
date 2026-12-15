import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { AnimatedText } from "../ui/AnimatedText";

const ease = [0.22, 1, 0.36, 1];

/**
 * Dark hero used at the top of every inner page.
 * `accent` = "brand" (software) | "signal" (infrastructure).
 */
export default function PageHero({ eyebrow, title, description, crumbs = [], actions, visual, accent = "brand", illo: Illo, children }) {
  // Pages without a product visual get a floating 3D illustration on large screens.
  const art = visual ?? (Illo ? (
    <div aria-hidden="true" className="relative hidden lg:block">
      <div className="absolute left-1/2 top-1/2 h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/40 blur-[90px]" />
      <div className="relative mx-auto aspect-square w-[78%] max-w-[420px] animate-float-slow"><Illo /></div>
    </div>
  ) : null);
  const glow = accent === "signal" ? "bg-signal-500/25" : "bg-brand-600/35";
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 pt-[72px] text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid mask-radial opacity-70" />
      <div aria-hidden="true" className={`absolute -top-40 right-[-10%] -z-10 h-[520px] w-[520px] rounded-full blur-[120px] ${glow}`} />

      <div className={`container-page relative grid items-center gap-12 pb-16 pt-14 sm:pb-20 sm:pt-16 ${art ? "lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pb-24" : "lg:pb-24"}`}>
        <div className="max-w-2xl">
          {crumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-slate-400">
                <li><Link to="/" className="hover:text-white">Home</Link></li>
                {crumbs.map((c) => (
                  <li key={c.label} className="flex items-center gap-1.5">
                    <ChevronRight size={13} aria-hidden="true" />
                    {c.to ? <Link to={c.to} className="hover:text-white">{c.label}</Link> : <span aria-current="page" className="text-slate-200">{c.label}</span>}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          {eyebrow && (
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}
              className={`eyebrow ${accent === "signal" ? "text-signal-300" : "text-brand-300"}`}>
              <span aria-hidden="true" className={`h-px w-6 ${accent === "signal" ? "bg-signal-400" : "bg-brand-400"}`} />
              {eyebrow}
            </motion.p>
          )}
          <h1 className="mt-4 text-[clamp(2.2rem,5vw,3.6rem)] font-semibold leading-[1.06]">
            <AnimatedText text={title} trigger="load" delay={0.05} />
          </h1>
          {description && (
            <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.12 }}
              className="mt-6 max-w-xl text-[17px] leading-relaxed text-slate-300 sm:text-lg">
              {description}
            </motion.p>
          )}
          {actions && (
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.2 }}
              className="mt-9 flex flex-wrap gap-3">
              {actions}
            </motion.div>
          )}
          {children}
        </div>
        {art && (
          <motion.div initial={{ opacity: 0, y: 30, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.9, ease, delay: 0.15 }}>
            {art}
          </motion.div>
        )}
      </div>
    </section>
  );
}
