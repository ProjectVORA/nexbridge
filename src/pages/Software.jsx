import { Link } from "react-router-dom";
import { ArrowRight, Check, Laptop, Server, Network } from "lucide-react";

import Seo from "../components/ui/Seo";
import Button from "../components/ui/Button";
import SectionHeader from "../components/ui/SectionHeader";
import { Reveal, Stagger, StaggerItem } from "../components/ui/Reveal";
import PageHero from "../components/sections/PageHero";
import ContactCta from "../components/sections/ContactCta";
import { BrowserFrame, productMocks, productUrls } from "../components/mockups";
import ProjectMock from "../components/mockups/ProjectMock";
import { softwareProducts } from "../data/software";

const rollout = [
  { title: "Demo & requirements", text: "We show you the product and understand how your team works today." },
  { title: "Setup & configuration", text: "We set the system up around your departments, workflows and users." },
  { title: "Getting your team started", text: "We help your people get comfortable using it day to day." },
  { title: "Ongoing support", text: "We stay available for questions, changes and support as you grow." },
];

export default function Software() {
  return (
    <>
      <Seo title="Business Software Solutions" description="Ticketing & service management, HRMS, inventory management and project management software that simplifies daily business operations." />
      <PageHero
        crumbs={[{ label: "Software" }]}
        eyebrow="Business Software Solutions"
        title="Software that simplifies how your business runs"
        description="Four management systems that replace spreadsheets, registers and scattered messages with clear, shared processes — for service requests, people, stock and projects."
        actions={<><Button to="/contact?type=demo" size="lg" arrow>Request a demo</Button><Button href="#products" size="lg" variant="outline-dark">See the products</Button></>}
        visual={<BrowserFrame url="projects / timeline"><ProjectMock /></BrowserFrame>}
      />

      {/* Product overview strip */}
      <section className="border-b border-slate-200 bg-white">
        <div className="container-page">
          <Stagger as="ul" className="grid divide-y divide-slate-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {softwareProducts.map((p) => (
              <StaggerItem as="li" key={p.slug}>
                <a href={`#${p.slug}`} className="group flex h-full items-start gap-3 py-7 sm:px-5 lg:first:pl-0">
                  <p.icon size={20} className="mt-0.5 shrink-0 text-brand-600" />
                  <span>
                    <span className="block font-semibold text-ink group-hover:text-brand-700">{p.label}</span>
                    <span className="mt-1 block text-[14px] leading-snug text-slate-500">{p.tagline}</span>
                  </span>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Products, alternating layout */}
      <section id="products" className="scroll-mt-20 bg-white py-24 sm:py-28">
        <div className="container-page space-y-28 sm:space-y-32">
          {softwareProducts.map((p, i) => {
            const Mock = productMocks[p.slug];
            const flip = i % 2 === 1;
            return (
              <article key={p.slug} id={p.slug} className="grid scroll-mt-28 items-center gap-12 lg:grid-cols-2 lg:gap-16">
                <Reveal className={flip ? "lg:order-2" : ""}>
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600"><p.icon size={22} /></span>
                  <h2 className="mt-6 text-[clamp(1.7rem,3vw,2.4rem)] font-semibold leading-tight text-ink">{p.name}</h2>
                  <p className="mt-4 text-[17px] leading-relaxed text-slate-600">{p.summary}</p>
                  <p className="mt-5 border-l-2 border-amber-300 pl-4 text-[15px] leading-relaxed text-slate-600">
                    <span className="font-semibold text-ink">The problem: </span>{p.problem}
                  </p>
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {p.features.map((f) => (
                      <li key={f.title} className="flex items-start gap-2 text-[14.5px] text-slate-700"><Check size={16} className="mt-0.5 shrink-0 text-brand-600" />{f.title}</li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button to={`/software/${p.slug}`} arrow>Explore {p.shortName}</Button>
                    <Button to={`/contact?type=demo&product=${p.slug}`} variant="outline">Request a demo</Button>
                  </div>
                </Reveal>
                <Reveal delay={0.1} className={`relative ${flip ? "lg:order-1" : ""}`}>
                  <div aria-hidden="true" className={`absolute inset-0 -z-10 rounded-[2rem] ${flip ? "-rotate-2" : "rotate-2"} bg-gradient-to-br from-brand-100 to-cyan-50`} />
                  <div className="p-4 sm:p-8">
                    <BrowserFrame url={productUrls[p.slug]}><Mock /></BrowserFrame>
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      {/* Rollout */}
      <section className="bg-slate-50 py-24 sm:py-28">
        <div className="container-page">
          <SectionHeader eyebrow="Implementation" title="We don't just hand over a login" description="Every software rollout is handled by our team, from the first demo to day-to-day support." />
          <Stagger as="ol" className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {rollout.map((r, i) => (
              <StaggerItem as="li" key={r.title} className="rounded-[var(--radius-card)] border border-slate-200 bg-white p-6">
                <span className="font-display text-sm font-semibold text-brand-600">Step {i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold text-ink">{r.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{r.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Cross-sell */}
      <section className="bg-white py-24 sm:py-28">
        <div className="container-page">
          <Reveal className="grid gap-10 overflow-hidden rounded-[var(--radius-panel)] bg-navy-900 p-8 text-white sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow text-signal-300">Complete the picture</p>
              <h2 className="mt-4 text-[clamp(1.6rem,3vw,2.3rem)] font-semibold leading-tight">Need the hardware and network to run it on?</h2>
              <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-slate-300">We also supply and install the computers, servers and networks your teams use every day — so your software and infrastructure are planned together.</p>
              <div className="mt-8"><Button to="/it-products" variant="light" arrow>Explore IT products</Button></div>
            </div>
            <ul className="grid gap-3">
              {[[Laptop, "Laptops, desktops & workstations", "/it-products/computing"], [Server, "Servers & storage", "/it-products/servers-storage"], [Network, "Networking & infrastructure", "/it-products/networking"]].map(([Icon, label, to]) => (
                <li key={to}>
                  <Link to={to} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/25 hover:bg-white/10">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-signal-400/15 text-signal-300"><Icon size={19} /></span>
                    <span className="flex-1 font-semibold">{label}</span>
                    <ArrowRight size={17} className="text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-white" />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <ContactCta title="See the software working for your business." description="Book a demo of any product and we'll walk you through it using examples from your own operations." />
    </>
  );
}
