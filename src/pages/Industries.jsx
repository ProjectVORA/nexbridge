import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { IlloPanel } from "../components/ui/IlloCard";
import { illoFor, BuildingIllo } from "../components/illustrations";

import Seo from "../components/ui/Seo";
import Button from "../components/ui/Button";
import { Reveal } from "../components/ui/Reveal";
import PageHero from "../components/sections/PageHero";
import ContactCta from "../components/sections/ContactCta";
import { industries } from "../data/company";
import { getSoftware } from "../data/software";
import { getCategory } from "../data/itProducts";

export default function Industries() {
  return (
    <>
      <Seo title="Industries We Serve" description="Business software and IT infrastructure for corporate offices, healthcare, education, retail, manufacturing and small and medium businesses." />
      <PageHero
        illo={BuildingIllo}
        crumbs={[{ label: "Industries" }]}
        eyebrow="Industries we serve"
        title="The right technology for the way your sector works"
        description="Every industry has different priorities. We combine business software, hardware and infrastructure to match them."
      >
        <ul className="mt-9 flex flex-wrap gap-2">
          {industries.map((i) => (
            <li key={i.slug}>
              <a href={`#${i.slug}`} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[14px] text-slate-200 transition hover:border-white/30 hover:bg-white/10">
                <i.icon size={15} className="text-signal-300" />{i.name}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="bg-white py-20 sm:py-24">
        <div className="container-page space-y-6">
          {industries.map((ind, idx) => (
            <Reveal key={ind.slug}>
              <article id={ind.slug} className="grid scroll-mt-24 overflow-hidden rounded-[var(--radius-panel)] border border-slate-200 bg-white lg:grid-cols-[0.9fr_1.1fr]">
                <div className={`relative min-h-[260px] ${idx % 2 ? "lg:order-2" : ""}`}>
                  <div className="absolute inset-0"><IlloPanel illo={illoFor[ind.slug]} className="h-full rounded-none" illoClassName="w-[52%] max-w-[300px]" /></div>
                  <h2 className="absolute bottom-5 left-6 flex items-center gap-2.5 text-2xl font-semibold text-white lg:hidden"><ind.icon size={22} className="text-signal-300" />{ind.name}</h2>
                </div>
                <div className="p-7 sm:p-10">
                  <h2 className="hidden items-center gap-3 text-[1.9rem] font-semibold text-ink lg:flex">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600"><ind.icon size={21} /></span>{ind.name}
                  </h2>
                  <p className="text-[17px] leading-relaxed text-slate-600 lg:mt-5">{ind.summary}</p>

                  <h3 className="mt-7 font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-slate-500">Common priorities</h3>
                  <ul className="mt-3 space-y-2">
                    {ind.needs.map((n) => <li key={n} className="flex items-start gap-2.5 text-[15px] text-slate-700"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />{n}</li>)}
                  </ul>

                  <div className="mt-7 grid gap-6 sm:grid-cols-2">
                    <div>
                      <h3 className="font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-brand-600">Software</h3>
                      <ul className="mt-3 space-y-1.5">
                        {ind.software.map((s) => { const p = getSoftware(s); return (
                          <li key={s}><Link to={`/software/${s}`} className="inline-flex items-center gap-2 text-[15px] font-medium text-ink hover:text-brand-700"><p.icon size={15} className="text-brand-600" />{p.label}</Link></li>
                        ); })}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-signal-600">Infrastructure</h3>
                      <ul className="mt-3 space-y-1.5">
                        {ind.infrastructure.map((s) => { const c = getCategory(s); return (
                          <li key={s}><Link to={`/it-products/${s}`} className="inline-flex items-center gap-2 text-[15px] font-medium text-ink hover:text-signal-600"><c.icon size={15} className="text-signal-600" />{c.name}</Link></li>
                        ); })}
                      </ul>
                    </div>
                  </div>

                  <Link to="/contact?type=general" className="mt-8 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-600 hover:text-brand-700">
                    Discuss your {ind.name.toLowerCase()} requirements <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="container-page flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <p className="max-w-2xl text-[17px] text-slate-700"><span className="font-semibold text-ink">Don't see your industry?</span> Our software and infrastructure work for most organisations. Tell us how your business runs and we'll suggest what fits.</p>
          <Button to="/contact" variant="dark" arrow>Talk to our team</Button>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
