import { Handshake } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import Button from "../ui/Button";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";
import { itServices } from "../../data/company";
import { IlloPanel } from "../ui/IlloCard";
import { GearIllo } from "../illustrations";

export default function ServicesSection() {
  const services = itServices;
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 py-24 text-white sm:py-28" aria-labelledby="services-title">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-50 mask-fade-b" />
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeader
              tone="dark"
              accent="signal"
              eyebrow="IT services"
              titleId="services-title" title="We don't just deliver equipment. We make it work."
              description="Our engineers handle installation, configuration and the ongoing support that keeps your systems healthy long after go-live."
            />
            <Reveal delay={0.1} className="relative mt-10">
              <IlloPanel illo={GearIllo} className="aspect-[16/11] pb-16" illoClassName="w-[52%] max-w-[300px]" />
              <div className="absolute inset-x-4 bottom-4 flex items-center gap-4 rounded-2xl bg-navy-900/85 p-4 ring-1 ring-white/10 backdrop-blur-md sm:inset-x-5 sm:bottom-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-signal-400 text-navy-950"><Handshake size={20} /></span>
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold">One team, from installation to long-term support</p>
                  <p className="text-[13px] text-slate-400">No handing you between suppliers when something needs fixing.</p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:pt-4">
            <Stagger as="ul" className="grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-white/10 sm:grid-cols-2">
              {services.map((s) => (
                <StaggerItem as="li" key={s.slug} className="bg-navy-900 p-6 transition-colors duration-300 hover:bg-navy-800">
                  <s.icon size={22} className="text-signal-400" />
                  <h3 className="mt-4 font-sans text-[16px] font-semibold">{s.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-slate-400">{s.text}</p>
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal delay={0.15} className="mt-8 flex flex-wrap gap-3">
              <Button to="/it-services" variant="light" arrow>Explore IT services</Button>
              <Button to="/contact?type=support" variant="outline-dark">Request IT support</Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
