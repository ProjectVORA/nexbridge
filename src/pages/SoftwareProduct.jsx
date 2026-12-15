import { Link, useParams } from "react-router-dom";
import { ArrowRight, Check, X } from "lucide-react";

import Seo from "../components/ui/Seo";
import Button from "../components/ui/Button";
import SectionHeader from "../components/ui/SectionHeader";
import { Reveal, Stagger, StaggerItem } from "../components/ui/Reveal";
import PageHero from "../components/sections/PageHero";
import EnquiryForm from "../components/forms/EnquiryForm";
import { BrowserFrame, productMocks, productUrls } from "../components/mockups";
import { getSoftware, softwareProducts } from "../data/software";
import NotFound from "./NotFound";

export default function SoftwareProduct() {
  const { slug } = useParams();
  const p = getSoftware(slug);
  if (!p) return <NotFound />;
  const Mock = productMocks[p.slug];
  const others = softwareProducts.filter((o) => o.slug !== p.slug);

  return (
    <>
      <Seo title={p.name} description={`${p.summary} ${p.problem}`.slice(0, 158)} />
      <PageHero
        crumbs={[{ label: "Software", to: "/software" }, { label: p.label }]}
        eyebrow={p.name}
        title={p.tagline}
        description={p.summary}
        actions={<><Button href="#demo" size="lg" arrow>Request a demo</Button><Button href="#features" size="lg" variant="outline-dark">See features</Button></>}
        visual={<BrowserFrame url={productUrls[p.slug]}><Mock /></BrowserFrame>}
      />

      {/* Problem → solution */}
      <section className="bg-white py-24 sm:py-28">
        <div className="container-page">
          <SectionHeader eyebrow="Why it matters" title="From everyday frustration to a clear process" description={p.problem} />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <Reveal className="rounded-[var(--radius-card)] border border-slate-200 bg-slate-50 p-8">
              <h3 className="text-lg font-semibold text-ink">Sound familiar?</h3>
              <ul className="mt-6 space-y-4">
                {p.painPoints.map((pain) => (
                  <li key={pain} className="flex gap-3 text-[15.5px] leading-relaxed text-slate-600">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-rose-100 text-rose-600"><X size={13} strokeWidth={3} /></span>{pain}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1} className="rounded-[var(--radius-card)] bg-gradient-to-br from-brand-600 to-brand-800 p-8 text-white">
              <h3 className="text-lg font-semibold">How it helps your team</h3>
              <ul className="mt-6 space-y-5">
                {p.benefits.map((b) => (
                  <li key={b.title} className="flex gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/15 text-signal-300"><Check size={13} strokeWidth={3} /></span>
                    <span>
                      <span className="block text-[16px] font-semibold">{b.title}</span>
                      <span className="mt-1 block text-[15px] leading-relaxed text-brand-100">{b.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-20 bg-slate-50 py-24 sm:py-28">
        <div className="container-page">
          <SectionHeader eyebrow="Features" title="What's included" description="Core modules, explained in plain terms." />
          <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.features.map((f) => (
              <StaggerItem key={f.title} className="group rounded-[var(--radius-card)] border border-slate-200 bg-white p-7 transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white"><f.icon size={20} /></span>
                <h3 className="mt-5 text-[17px] font-semibold text-ink">{f.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{f.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Use cases */}
      <section className="bg-white py-24 sm:py-28">
        <div className="container-page">
          <SectionHeader eyebrow="Use cases" title="Where it makes a difference" />
          <Stagger className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-slate-200 bg-slate-200 md:grid-cols-3">
            {p.useCases.map((u, i) => (
              <StaggerItem key={u.title} className="bg-white p-8">
                <span className="font-display text-[40px] font-semibold leading-none text-brand-100">0{i + 1}</span>
                <h3 className="mt-5 text-lg font-semibold text-ink">{u.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{u.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Demo enquiry */}
      <section id="demo" className="scroll-mt-20 bg-slate-50 py-24 sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow text-brand-600"><span aria-hidden="true" className="h-px w-6 bg-brand-500" />Request a demo</p>
            <h2 className="mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold leading-tight text-ink">See {p.label} in action</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-slate-600">Tell us a little about your business. We'll arrange a walkthrough focused on the way your team actually works, and answer any questions.</p>
            <ul className="mt-8 space-y-3 text-[15px] text-slate-700">
              {["A walkthrough of the core modules", "Discussion of your current process", "Guidance on setup and next steps"].map((t) => (
                <li key={t} className="flex items-center gap-3"><Check size={17} className="text-brand-600" />{t}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[var(--radius-panel)] border border-slate-200 bg-white p-6 shadow-[var(--shadow-card)] sm:p-9">
            <EnquiryForm defaultType="demo" defaultProduct={p.slug} lockType key={p.slug} />
          </Reveal>
        </div>
      </section>

      {/* Other products */}
      <section className="bg-white py-20">
        <div className="container-page">
          <h2 className="text-xl font-semibold text-ink">Explore our other software</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} to={`/software/${o.slug}`} className="group flex items-center gap-4 rounded-2xl border border-slate-200 p-5 transition hover:border-brand-200 hover:bg-brand-50/40">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600"><o.icon size={20} /></span>
                <span className="flex-1">
                  <span className="block font-semibold text-ink">{o.label}</span>
                  <span className="mt-0.5 block text-[13.5px] text-slate-500">{o.tagline}</span>
                </span>
                <ArrowRight size={17} className="shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
