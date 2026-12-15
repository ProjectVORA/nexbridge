import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "../ui/Reveal";
import SectionHeader from "../ui/SectionHeader";
import { BrowserFrame } from "../mockups";
import HrmsMock from "../mockups/HrmsMock";
import { LaptopIllo, ServerIllo, CameraIllo } from "../illustrations";

/** The two core business categories, each with its own visual identity. */
export default function Categories() {
  return (
    <section id="solutions" className="scroll-mt-20 bg-slate-50 py-24 sm:py-28" aria-labelledby="categories-title">
      <div className="container-page">
        <SectionHeader
          eyebrow="What we do"
          titleId="categories-title" title="Two ways we help your business run better"
          description="We work across two connected areas. Choose where you'd like to start — or talk to us about both."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Software */}
          <Reveal className="group relative flex flex-col overflow-hidden rounded-[var(--radius-panel)] bg-gradient-to-br from-brand-600 to-brand-800 text-white">
            <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-60 mask-fade-b" />
            <div className="relative p-8 sm:p-10">
              <p className="eyebrow text-brand-200">01 — Business Software Solutions</p>
              <h3 className="mt-4 text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold leading-tight">Software that simplifies daily operations</h3>
              <p className="mt-4 max-w-md text-[16px] leading-relaxed text-brand-100">
                Management systems for service requests, people, stock and projects — so your teams spend less time on paperwork and more on the work that matters.
              </p>
              <ul className="mt-6 grid gap-2 text-[14.5px] sm:grid-cols-2">
                {["Ticketing & Service Management", "HRMS", "Inventory Management", "Project Management"].map((t) => (
                  <li key={t} className="flex items-center gap-2"><Check size={15} className="text-signal-300" />{t}</li>
                ))}
              </ul>
              <Link to="/software" className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-brand-700 transition hover:bg-brand-50">
                Explore software <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
            <div className="relative mt-auto px-8 sm:px-10">
              <BrowserFrame url="hrms / attendance" className="translate-y-6 rounded-b-none transition-transform duration-500 group-hover:translate-y-3">
                <HrmsMock />
              </BrowserFrame>
            </div>
          </Reveal>

          {/* IT products & infrastructure */}
          <Reveal delay={0.1} className="group relative flex flex-col overflow-hidden rounded-[var(--radius-panel)] bg-navy-900 text-white">
            <div className="relative p-8 sm:p-10">
              <p className="eyebrow text-signal-300">02 — IT Products & Infrastructure</p>
              <h3 className="mt-4 text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold leading-tight">Hardware and infrastructure, installed and supported</h3>
              <p className="mt-4 max-w-md text-[16px] leading-relaxed text-slate-300">
                We supply, configure, install and maintain the equipment your business depends on — from the laptop on each desk to the server room and the cameras at your door.
              </p>
              <ul className="mt-6 grid gap-2 text-[14.5px] sm:grid-cols-2">
                {["Laptops, desktops & workstations", "CCTV & surveillance", "Servers & storage", "Networking & support"].map((t) => (
                  <li key={t} className="flex items-center gap-2"><Check size={15} className="text-signal-400" />{t}</li>
                ))}
              </ul>
              <Link to="/it-products" className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-signal-400 px-5 text-sm font-semibold text-navy-950 transition hover:bg-signal-300">
                Explore IT products <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
            <div className="relative mt-auto min-h-[260px] flex-1 overflow-hidden">
              <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-48 w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/40 blur-[70px]" />
              <div aria-hidden="true" className="absolute inset-x-6 bottom-8 grid grid-cols-3 items-end gap-2 transition-transform duration-700 ease-out group-hover:-translate-y-2 sm:inset-x-10">
                <div className="h-32 sm:h-40"><LaptopIllo /></div>
                <div className="h-44 sm:h-56"><ServerIllo /></div>
                <div className="h-32 sm:h-40"><CameraIllo /></div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
