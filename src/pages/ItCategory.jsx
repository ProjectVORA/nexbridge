import { Link, useParams } from "react-router-dom";
import { IlloPanel } from "../components/ui/IlloCard";
import { illoFor, AccessoriesIllo } from "../components/illustrations";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import Seo from "../components/ui/Seo";
import Button from "../components/ui/Button";
import SectionHeader from "../components/ui/SectionHeader";
import { Reveal, Stagger, StaggerItem } from "../components/ui/Reveal";
import PageHero from "../components/sections/PageHero";
import EnquiryForm from "../components/forms/EnquiryForm";
import { getCategory, itCategories } from "../data/itProducts";
import NotFound from "./NotFound";

export default function ItCategory() {
  const { slug } = useParams();
  const c = getCategory(slug);
  if (!c) return <NotFound />;
  const others = itCategories.filter((o) => o.slug !== c.slug);
  const Illo = illoFor[c.slug];

  return (
    <>
      <Seo title={c.name} description={c.summary} />
      <PageHero
        accent="signal"
        illo={Illo}
        crumbs={[{ label: "IT Products", to: "/it-products" }, { label: c.name }]}
        eyebrow={c.name}
        title={c.tagline}
        description={c.summary}
        actions={<><Button href="#quote" size="lg" arrow>Request a quote</Button><Button href="#range" size="lg" variant="outline-dark">What we supply</Button></>}
      />

      {/* Range */}
      <section id="range" className="scroll-mt-20 bg-white py-24 sm:py-28">
        <div className="container-page">
          <SectionHeader accent="signal" eyebrow="What we supply" title={`Our ${c.name.toLowerCase()} range`} description="We'll recommend specific models and quantities once we understand your requirements." />
          <Stagger className={`mt-14 grid gap-4 sm:grid-cols-2 ${c.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
            {c.items.map((it) => (
              <StaggerItem key={it.name} id={it.name === "Computer accessories" ? "accessories" : undefined}
                className="scroll-mt-28 rounded-[var(--radius-card)] border border-slate-200 bg-white p-7 transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-cyan-50 text-signal-600"><it.icon size={20} /></span>
                <h3 className="mt-5 text-[17px] font-semibold text-ink">{it.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{it.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Included + gallery */}
      <section className="bg-navy-900 py-24 text-white sm:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <p className="eyebrow text-signal-300"><span aria-hidden="true" className="h-px w-6 bg-signal-400" />More than a delivery</p>
            <h2 className="mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold leading-tight">What's included when you work with us</h2>
            <ul className="mt-8 space-y-4">
              {c.included.map((t) => (
                <li key={t} className="flex gap-3 text-[16px] text-slate-200"><CheckCircle2 size={20} className="mt-0.5 shrink-0 text-signal-400" />{t}</li>
              ))}
            </ul>
            <h3 className="mt-12 font-sans text-[13px] font-bold uppercase tracking-[0.14em] text-slate-400">Commonly used for</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {c.usedFor.map((u) => <li key={u} className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[14px] text-slate-200">{u}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <IlloPanel illo={c.slug === "computing" ? AccessoriesIllo : Illo} className="aspect-[4/3] rounded-[var(--radius-panel)]" illoClassName="w-[56%] max-w-[340px]" />
          </Reveal>
        </div>
      </section>

      {/* Quote form */}
      <section id="quote" className="scroll-mt-20 bg-slate-50 py-24 sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow text-signal-600"><span aria-hidden="true" className="h-px w-6 bg-signal-500" />Request a quote</p>
            <h2 className="mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold leading-tight text-ink">Tell us what you need</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-slate-600">Share the quantities, locations or specifications you have in mind — or simply describe the problem you want to solve. We'll come back with a recommendation and a quote.</p>
            <Link to="/it-services" className="mt-8 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-600 hover:text-brand-700">
              Installation, support & AMC <ArrowRight size={16} />
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[var(--radius-panel)] border border-slate-200 bg-white p-6 shadow-[var(--shadow-card)] sm:p-9">
            <EnquiryForm defaultType="quote" defaultCategory={c.slug} lockType key={c.slug} />
          </Reveal>
        </div>
      </section>

      {/* Other categories */}
      <section className="bg-white py-20">
        <div className="container-page">
          <h2 className="text-xl font-semibold text-ink">Other IT product categories</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} to={`/it-products/${o.slug}`} className="group relative isolate flex min-h-[160px] items-end overflow-hidden rounded-2xl bg-[linear-gradient(150deg,#6683ff_0%,#4762fb_45%,#2f47e6_100%)] p-5 text-white shadow-[0_20px_44px_-24px_rgb(50_69_240/0.7)] transition-transform duration-300 hover:-translate-y-1">
                {(() => { const O = illoFor[o.slug]; return (
                  <span aria-hidden="true" className="absolute -right-3 top-3 -z-10 h-[78%] w-[52%] transition-transform duration-500 group-hover:-translate-y-1.5"><O /></span>
                ); })()}
                <span className="flex w-full items-center justify-between font-semibold">{o.name}<ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
