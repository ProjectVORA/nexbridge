import { AnimatedText } from "../ui/AnimatedText";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";
import { whyUs } from "../../data/company";
import { IlloPanel } from "../ui/IlloCard";
import { LayersIllo } from "../illustrations";

export default function WhySection() {
  return (
    <section className="bg-slate-50 py-24 sm:py-28" aria-labelledby="why-title">
      <div className="container-page grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow text-brand-600"><span aria-hidden="true" className="h-px w-6 bg-brand-500" />Why choose us</p>
          <h2 id="why-title" className="mt-4 text-[clamp(1.9rem,3.6vw,2.9rem)] font-semibold leading-[1.1] text-ink">
            <AnimatedText text="Fewer vendors. Fewer gaps. One team accountable." />
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-slate-600">
            When your software, hardware and support come from different places, problems fall between them. We bring them together.
          </p>
          <IlloPanel illo={LayersIllo} className="mt-10 aspect-[16/10]" illoClassName="w-[46%] max-w-[280px]" />
        </Reveal>

        <Stagger as="ol" className="divide-y divide-slate-200 border-y border-slate-200">
          {whyUs.map((w, i) => (
            <StaggerItem as="li" key={w.title} className="group grid grid-cols-[auto_1fr] gap-x-6 py-8 sm:gap-x-8">
              <span className="font-display text-[15px] font-semibold text-slate-400 transition-colors group-hover:text-brand-600">0{i + 1}</span>
              <div>
                <div className="flex items-center gap-3">
                  <w.icon size={20} className="text-brand-600" />
                  <h3 className="text-xl font-semibold text-ink">{w.title}</h3>
                </div>
                <p className="mt-2.5 max-w-xl text-[16px] leading-relaxed text-slate-600">{w.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
