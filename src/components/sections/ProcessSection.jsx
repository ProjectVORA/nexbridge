import { motion } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import { Stagger, StaggerItem } from "../ui/Reveal";
import { processSteps } from "../../data/company";

export default function ProcessSection({ title = "A simple, clear way of working", description = "Whether you need one product or a complete setup, every engagement follows the same four steps." }) {
  return (
    <section className="bg-white py-24 sm:py-28" aria-labelledby="process-title">
      <div className="container-page">
        <SectionHeader eyebrow="How we work" titleId="process-title" title={title} description={description} align="center" />

        <div className="relative mt-16">
          {/* connecting line (desktop) */}
          <div aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-slate-200 lg:block">
            <motion.div
              className="h-px origin-left bg-gradient-to-r from-brand-500 to-signal-400"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <Stagger as="ol" gap={0.15} className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {processSteps.map((s, i) => (
              <StaggerItem as="li" key={s.title} className="relative text-center">
                <div className="relative mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-slate-200 bg-white text-brand-600 shadow-[var(--shadow-card)]">
                  <s.icon size={22} />
                  <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-ink font-display text-[11px] font-semibold text-white">{i + 1}</span>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-ink">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-[260px] text-[15px] leading-relaxed text-slate-600">{s.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
