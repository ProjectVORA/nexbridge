import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Check } from "lucide-react";

import SectionHeader from "../ui/SectionHeader";
import Button from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { BrowserFrame, productMocks, productUrls } from "../mockups";
import { softwareProducts } from "../../data/software";

const ease = [0.22, 1, 0.36, 1];

/** Interactive tabbed showcase of the four software products. */
export default function SoftwareShowcase() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const product = softwareProducts[active];
  const Mock = productMocks[product.slug];

  const onKeyDown = (e) => {
    const n = softwareProducts.length;
    let next = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (active + 1) % n;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (active - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next !== null) {
      e.preventDefault();
      setActive(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <section className="bg-white py-24 sm:py-28" aria-labelledby="software-title">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Business software"
            titleId="software-title" title="Four systems. One simpler way to run your operations."
            description="Each product replaces a manual, error-prone process with a clear, shared system your team can rely on."
          />
          <Reveal delay={0.1} className="shrink-0">
            <Button to="/software" variant="outline" arrow>View all software</Button>
          </Reveal>
        </div>

        <div className="mt-14 space-y-4">
          {/* Tabs */}
          <div role="tablist" aria-label="Software products" onKeyDown={onKeyDown}
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
            {softwareProducts.map((p, i) => {
              const selected = i === active;
              return (
                <button
                  key={p.slug}
                  ref={(el) => (tabRefs.current[i] = el)}
                  role="tab"
                  id={`sw-tab-${p.slug}`}
                  aria-selected={selected}
                  aria-controls={`sw-panel-${p.slug}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`relative flex min-w-[220px] shrink-0 items-center gap-3.5 rounded-2xl border p-4 text-left transition-colors duration-200 lg:min-w-0 ${
                    selected ? "border-brand-200 bg-brand-50/60" : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {selected && <motion.span layoutId="sw-indicator" className="absolute inset-x-4 bottom-0 hidden h-[3px] rounded-t-full bg-brand-600 lg:block" transition={{ duration: 0.35, ease }} />}
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors ${selected ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-500"}`}>
                    <p.icon size={19} />
                  </span>
                  <span>
                    <span className={`block text-[15px] font-semibold ${selected ? "text-ink" : "text-slate-700"}`}>{p.label}</span>
                    <span className="mt-0.5 block text-[12.5px] text-slate-500">{p.features.length} core modules</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Panel */}
          <div className="relative min-w-0 overflow-hidden rounded-[var(--radius-panel)] border border-slate-200 bg-gradient-to-br from-slate-50 to-white">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={product.slug}
                role="tabpanel"
                id={`sw-panel-${product.slug}`}
                aria-labelledby={`sw-tab-${product.slug}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease }}
                className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12"
              >
                <div className="flex flex-col">
                  <h3 className="text-2xl font-semibold text-ink">{product.name}</h3>
                  <p className="mt-3 text-[16px] leading-relaxed text-slate-600">{product.summary}</p>

                  <div className="mt-6 rounded-xl border border-amber-200/70 bg-amber-50/60 p-4">
                    <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-amber-700"><AlertCircle size={14} />The problem it solves</p>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-slate-700">{product.problem}</p>
                  </div>

                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {product.features.slice(0, 6).map((f) => (
                      <li key={f.title} className="flex items-start gap-2 text-[14px] text-slate-700">
                        <Check size={16} className="mt-0.5 shrink-0 text-brand-600" />{f.title}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button to={`/software/${product.slug}`} arrow>Explore product</Button>
                    <Button to={`/contact?type=demo&product=${product.slug}`} variant="outline">Request a demo</Button>
                  </div>
                </div>

                <div className="relative self-center">
                  <div aria-hidden="true" className="absolute -inset-6 rounded-[2rem] bg-brand-500/10 blur-2xl" />
                  <BrowserFrame url={productUrls[product.slug]} className="relative">
                    <Mock />
                  </BrowserFrame>
                  <p className="mt-3 text-center text-[12px] text-slate-400">Interface preview with sample data</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
