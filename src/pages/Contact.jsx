import { useSearchParams } from "react-router-dom";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import Seo from "../components/ui/Seo";
import { Reveal } from "../components/ui/Reveal";
import PageHero from "../components/sections/PageHero";
import EnquiryForm from "../components/forms/EnquiryForm";
import { site } from "../data/site";

const details = [
  { icon: Phone, label: "Phone", value: site.phone.display, href: site.phone.href },
  { icon: Mail, label: "Email", value: site.email.display, href: site.email.href },
  { icon: MapPin, label: "Location", value: site.location.display },
  { icon: Clock, label: "Working hours", value: site.hours.display },
];

export default function Contact() {
  const [params] = useSearchParams();
  const type = params.get("type") || "general";
  const product = params.get("product") || "";
  const category = params.get("category") || "";

  return (
    <>
      <Seo title="Contact Us" description="Request a software demo, enquire about IT products, request IT support or contact our team." />
      <PageHero
        crumbs={[{ label: "Contact" }]}
        eyebrow="Contact us"
        title="Let's talk about what your business needs"
        description="Request a software demo, get a quote for IT products, ask for technical support or simply start a conversation. The right person from our team will get back to you."
      />

      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-12">
          <Reveal className="rounded-[var(--radius-panel)] border border-slate-200 bg-white p-6 shadow-[var(--shadow-card)] sm:p-10">
            <h2 className="text-2xl font-semibold text-ink">Send us an enquiry</h2>
            <p className="mt-2 text-[15px] text-slate-600">Fields marked <span className="text-rose-500">*</span> are required.</p>
            <div className="mt-8">
              {/* Re-mount when the URL changes so links like ?type=demo pre-fill the form. */}
              <EnquiryForm key={params.toString()} defaultType={type} defaultProduct={product} defaultCategory={category} />
            </div>
          </Reveal>

          <Reveal delay={0.1} as="aside" className="space-y-4 lg:pt-2">
            <h2 className="font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-slate-500">Contact details</h2>
            <ul className="space-y-3">
              {details.map((d) => {
                const inner = (
                  <>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600"><d.icon size={18} /></span>
                    <span className="min-w-0">
                      <span className="block text-[12.5px] text-slate-500">{d.label}</span>
                      <span className="block break-words text-[15px] font-semibold text-ink">{d.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={d.label}>
                    {d.href ? (
                      <a href={d.href} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-brand-200 hover:bg-brand-50/30">{inner}</a>
                    ) : (
                      <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="rounded-2xl bg-navy-900 p-6 text-white">
              <p className="font-semibold">Need help with an IT problem?</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-slate-300">Choose <span className="font-semibold text-white">IT support</span> in the form and describe the issue, or call us directly for urgent problems.</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
