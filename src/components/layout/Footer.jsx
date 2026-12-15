import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Clock } from "lucide-react";

import Logo from "../ui/Logo";
import { site } from "../../data/site";
import { softwareProducts } from "../../data/software";
import { itCategories } from "../../data/itProducts";

const columns = [
  {
    title: "Software",
    links: [
      ...softwareProducts.map((p) => ({ to: `/software/${p.slug}`, label: p.label })),
      { to: "/contact?type=demo", label: "Request a demo" },
    ],
  },
  {
    title: "IT Products",
    links: [
      ...itCategories.map((c) => ({ to: `/it-products/${c.slug}`, label: c.name })),
      { to: "/contact?type=quote", label: "Request a quote" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/about", label: "About us" },
      { to: "/it-services", label: "IT services & AMC" },
      { to: "/industries", label: "Industries" },
      { to: "/contact?type=support", label: "Request IT support" },
      { to: "/contact", label: "Contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#05070f_0%,#0a1240_45%,#1a2bb8_100%)] text-slate-300">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-40 mask-fade-b" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-1/2 -z-10 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-brand-500/40 blur-[120px]" />
      <div className="container-page relative">
        <div className="grid gap-12 py-16 lg:grid-cols-[1.3fr_2fr] lg:gap-16 lg:py-20">
          <div>
            <Logo tone="dark" />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed">
              {site.tagline} Business software, IT hardware, infrastructure and support — from one team.
            </p>
            <ul className="mt-8 space-y-3 text-[14px]">
              <li>
                <a href={site.phone.href} className="inline-flex items-center gap-3 hover:text-white">
                  <Phone size={16} className="text-signal-400" /> {site.phone.display}
                </a>
              </li>
              <li>
                <a href={site.email.href} className="inline-flex items-center gap-3 hover:text-white">
                  <Mail size={16} className="text-signal-400" /> {site.email.display}
                </a>
              </li>
              <li className="flex items-center gap-3"><MapPin size={16} className="text-signal-400" /> {site.location.display}</li>
              <li className="flex items-center gap-3"><Clock size={16} className="text-signal-400" /> {site.hours.display}</li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-white">{col.title}</h2>
                <ul className="mt-5 space-y-3 text-[14px]">
                  {col.links.map((l) => (
                    <li key={l.to + l.label}>
                      <Link to={l.to} className="transition-colors hover:text-white">{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/15 py-6 text-[13px] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="text-slate-300/80">Software · IT Products · Infrastructure · Support</p>
        </div>
      </div>
    </footer>
  );
}
