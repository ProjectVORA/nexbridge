import { AppWindow, Server, Eye, Target, MessageSquareText, Wrench, Users2 } from "lucide-react";

import Seo from "../components/ui/Seo";
import Button from "../components/ui/Button";
import SectionHeader from "../components/ui/SectionHeader";
import { Reveal, Stagger, StaggerItem } from "../components/ui/Reveal";
import PageHero from "../components/sections/PageHero";
import ProcessSection from "../components/sections/ProcessSection";
import ContactCta from "../components/sections/ContactCta";
import { whyUs } from "../data/company";
import { site } from "../data/site";
import { IlloPanel } from "../components/ui/IlloCard";
import { LayersIllo, ChartIllo } from "../components/illustrations";

const principles = [
  { icon: MessageSquareText, title: "Plain advice", text: "We explain options in business terms, not jargon, so you can decide with confidence." },
  { icon: Target, title: "Right-sized solutions", text: "We recommend what your business actually needs — nothing more." },
  { icon: Wrench, title: "Done properly", text: "Installations are neat, configured correctly and tested before we hand over." },
  { icon: Users2, title: "Here after go-live", text: "Support and maintenance are part of the relationship, not an afterthought." },
];

export default function About() {
  return (
    <>
      <Seo title="About Us" description={`${site.name} is a business technology and IT solutions company providing business software, IT hardware, infrastructure and technical support.`} />
      <PageHero
        crumbs={[{ label: "About" }]}
        eyebrow={`About ${site.name}`}
        title="We are your complete business technology partner"
        description="We provide the software, IT products, infrastructure and support businesses need to operate and grow — planned together and delivered by one team."
        actions={<><Button to="/contact" size="lg" arrow>Talk to our team</Button></>}
      />

      {/* Who we are */}
      <section className="bg-white py-24 sm:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal>
            <p className="eyebrow text-brand-600"><span aria-hidden="true" className="h-px w-6 bg-brand-500" />Who we are</p>
            <h2 className="mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold leading-tight text-ink">Software and infrastructure, under one roof</h2>
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-slate-600">
              <p>{site.name} is a business technology and IT solutions company. We develop business management software, and we supply, install and support the IT hardware and infrastructure businesses rely on every day.</p>
              <p>Most organisations end up managing one vendor for software, another for computers, another for CCTV and someone else for maintenance. When something goes wrong, it's hard to know who to call. We bring all of it together, so you have one partner who understands your whole setup.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative">
            <IlloPanel illo={LayersIllo} className="aspect-[4/3] rounded-[var(--radius-panel)]" illoClassName="w-[46%] max-w-[300px]" />
            <div className="absolute -bottom-8 -left-6 hidden w-[42%] overflow-hidden rounded-2xl border-4 border-white shadow-[var(--shadow-lift)] sm:block">
              <IlloPanel illo={ChartIllo} className="aspect-[4/3] rounded-none" illoClassName="w-[62%]" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Two areas */}
      <section className="bg-slate-50 py-24 sm:py-28">
        <div className="container-page">
          <SectionHeader eyebrow="What we provide" title="Two areas of expertise, one way of working" align="center" />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <Reveal className="rounded-[var(--radius-panel)] border border-slate-200 bg-white p-8 sm:p-10">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-600 text-white"><AppWindow size={22} /></span>
              <h3 className="mt-6 text-2xl font-semibold text-ink">Business Software Solutions</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-slate-600">Ticketing & service management, HRMS, inventory management and project management systems that simplify daily operations.</p>
              <Button to="/software" variant="ghost" arrow className="mt-6">Explore software</Button>
            </Reveal>
            <Reveal delay={0.1} className="rounded-[var(--radius-panel)] bg-navy-900 p-8 text-white sm:p-10">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-signal-400 text-navy-950"><Server size={22} /></span>
              <h3 className="mt-6 text-2xl font-semibold">IT Products & Infrastructure</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-slate-300">Computing equipment, CCTV and surveillance, servers, storage and networking — supplied, installed, configured and supported.</p>
              <Button to="/it-products" variant="ghost-dark" arrow className="mt-6">Explore IT products</Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="bg-white py-24 sm:py-28">
        <div className="container-page">
          <SectionHeader eyebrow="Our approach" title="How we work with every client" />
          <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p) => (
              <StaggerItem key={p.title} className="rounded-[var(--radius-card)] border border-slate-200 p-7">
                <p.icon size={22} className="text-brand-600" />
                <h3 className="mt-5 text-lg font-semibold text-ink">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{p.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Why us — compact */}
      <section className="bg-navy-900 py-24 text-white sm:py-28">
        <div className="container-page">
          <SectionHeader tone="dark" accent="signal" eyebrow="Why businesses choose us" title="One partner, accountable for the whole picture" />
          <Stagger className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-white/10 md:grid-cols-2 lg:grid-cols-5">
            {whyUs.map((w) => (
              <StaggerItem key={w.title} className="bg-navy-900 p-6">
                <w.icon size={21} className="text-signal-400" />
                <h3 className="mt-4 font-sans text-[16px] font-semibold leading-snug">{w.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-slate-400">{w.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Facts awaiting confirmation */}
      <section className="bg-white pt-24 sm:pt-28">
        <div className="container-page">
          <Reveal className="flex items-start gap-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-[15px] text-slate-600">
            <Eye size={20} className="mt-0.5 shrink-0 text-slate-400" />
            <p>
              <span className="font-semibold text-slate-800">Company story — to be added.</span> Founding year, team size, office locations, certifications and client references will be published here once confirmed.
            </p>
          </Reveal>
        </div>
      </section>

      <ProcessSection />
      <ContactCta />
    </>
  );
}
