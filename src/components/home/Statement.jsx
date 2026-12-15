import { ScrollRevealText } from "../ui/AnimatedText";

/** Scroll-linked statement: words brighten as the visitor reads down. */
export default function Statement() {
  return (
    <section className="bg-white py-24 sm:py-32" aria-label="Our approach">
      <div className="container-page">
        <p className="eyebrow text-brand-600"><span aria-hidden="true" className="h-px w-6 bg-brand-500" />Why one partner</p>
        <ScrollRevealText
          className="mt-6 max-w-5xl font-display text-[clamp(1.7rem,3.8vw,3.1rem)] font-semibold leading-[1.18] tracking-tight text-ink"
          text="Most businesses juggle one vendor for software, another for computers, another for cameras and someone else for repairs. We replace them with one team that plans, delivers and supports everything — together."
          highlight={["one", "team", "together"]}
        />
      </div>
    </section>
  );
}
