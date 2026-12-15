import { Link } from "react-router-dom";
import { ArrowRight, PackageSearch, Truck, Wrench, Headphones } from "lucide-react";
import { IlloPanel } from "../components/ui/IlloCard";
import { illoFor, NetworkIllo } from "../components/illustrations";

import Seo from "../components/ui/Seo";
import Button from "../components/ui/Button";
import SectionHeader from "../components/ui/SectionHeader";
import { Reveal, Stagger, StaggerItem } from "../components/ui/Reveal";
import PageHero from "../components/sections/PageHero";
import ContactCta from "../components/sections/ContactCta";
import { itCategories } from "../data/itProducts";

const delivery = [
  { icon: PackageSearch, title: "Recommend", text: "We help you choose equipment that fits your work, space and budget." },
  { icon: Truck, title: "Supply", text: "We source and deliver the hardware to your premises." },
  { icon: Wrench, title: "Install & configure", text: "We set everything up, connect it and test that it works." },
  { icon: Headphones, title: "Support", text: "We stay on hand for maintenance, troubleshooting and AMC." },
];

export default function ItProducts() {
  return (
    <>
      <Seo title="IT Products & Infrastructure" description="Business laptops, desktops, workstations, CCTV surveillance, servers, storage and networking — supplied, installed, configured and supported." />
      <PageHero
        accent="signal"
        illo={NetworkIllo}
        crumbs={[{ label: "IT Products" }]}
        eyebrow="IT Products & Infrastructure"
        title="Hardware and infrastructure, delivered as a working solution"
        description="We supply, configure, install and support the technology your business depends on — computers, surveillance, servers, storage and networks."
        actions={<><Button to="/contact?type=quote" size="lg" arrow>Request a quote</Button><Button to="/it-services" size="lg" variant="outline-dark">Our IT services</Button></>}
      />

      {/* How we deliver */}
      <section className="border-b border-slate-200 bg-white py-16">
        <div className="container-page">
          <Stagger as="ol" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {delivery.map((d, i) => (
              <StaggerItem as="li" key={d.title} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cyan-50 text-signal-600"><d.icon size={20} /></span>
                <div>
                  <h2 className="font-sans text-[16px] font-semibold text-ink"><span className="text-slate-400">{i + 1}.</span> {d.title}</h2>
                  <p className="mt-1 text-[14.5px] leading-relaxed text-slate-600">{d.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-white py-24 sm:py-28">
        <div className="container-page">
          <SectionHeader accent="signal" eyebrow="Product categories" title="Everything from the desk to the server room" description="Choose a category to see what we supply and what's included." />
          <div className="mt-16 space-y-6">
            {itCategories.map((c, i) => (
              <Reveal key={c.slug}>
                <article className={`group grid overflow-hidden rounded-[var(--radius-panel)] border border-slate-200 bg-white lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                  <IlloPanel illo={illoFor[c.slug]} className="min-h-[300px] rounded-none" illoClassName="w-[58%] max-w-[340px]" />
                  <div className="flex flex-col p-8 sm:p-10">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-cyan-50 text-signal-600"><c.icon size={20} /></span>
                    <h3 className="mt-5 text-[clamp(1.5rem,2.4vw,1.9rem)] font-semibold text-ink">{c.name}</h3>
                    <p className="mt-3 text-[16px] leading-relaxed text-slate-600">{c.summary}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {c.items.map((it) => (
                        <li key={it.name} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-[13px] font-medium text-slate-700">{it.name}</li>
                      ))}
                    </ul>
                    <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-8">
                      <Button to={`/it-products/${c.slug}`} variant="dark" arrow>View {c.name.toLowerCase()}</Button>
                      <Button to={`/contact?type=quote&category=${c.slug}`} variant="outline">Enquire</Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container-page flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-semibold text-ink">Planning a complete office or site setup?</h2>
            <p className="mt-2 max-w-xl text-[16px] text-slate-600">Tell us about the space, the number of users and what you need. We'll recommend the right combination of equipment and services.</p>
          </div>
          <Link to="/contact?type=quote&category=multiple" className="inline-flex shrink-0 items-center gap-2 text-[15px] font-semibold text-brand-600 hover:text-brand-700">
            Describe your requirements <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
