import { AnimatedText } from "../ui/AnimatedText";
import { Link } from "react-router-dom";
import { ArrowUpRight, MonitorSmartphone, Server, LifeBuoy, MessagesSquare, Phone } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";
import { site } from "../../data/site";

const options = [
  { to: "/contact?type=demo", icon: MonitorSmartphone, title: "Request a software demo", text: "See Ticketing, HRMS, Inventory or Projects in action." },
  { to: "/contact?type=quote", icon: Server, title: "Enquire about IT products", text: "Get a quote for computers, CCTV, servers or networking." },
  { to: "/contact?type=support", icon: LifeBuoy, title: "Request IT support", text: "Tell us what's not working and we'll get in touch." },
  { to: "/contact?type=general", icon: MessagesSquare, title: "Contact our team", text: "Anything else — we're happy to talk it through." },
];

export default function ContactCta({ title = "Let's Build a Smarter Workplace Together.", description = "Tell us what you need — a software demo, a hardware quote or help with an IT problem — and the right person from our team will get back to you." }) {
  return (
    <section className="bg-white px-3 pb-3 sm:px-4 sm:pb-4" aria-labelledby="cta-title">
      <div className="relative isolate overflow-hidden rounded-[28px] bg-navy-900 py-20 text-white sm:py-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid mask-radial opacity-80" />
        <div aria-hidden="true" className="absolute -left-40 top-0 -z-10 h-[420px] w-[420px] rounded-full bg-brand-600/30 blur-[110px]" />
        <div aria-hidden="true" className="absolute -right-32 bottom-[-120px] -z-10 h-[380px] w-[380px] rounded-full bg-signal-500/20 blur-[110px]" />

        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-end">
            <Reveal>
              <p className="eyebrow text-signal-300"><span aria-hidden="true" className="h-px w-6 bg-signal-400" />Get started</p>
              <h2 id="cta-title" className="mt-4 text-[clamp(2rem,4.4vw,3.3rem)] font-semibold leading-[1.06]"><AnimatedText text={title} /></h2>
              <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-slate-300">{description}</p>
              <a href={site.phone.href} className="mt-8 inline-flex items-center gap-3 text-[15px] font-semibold text-white hover:text-signal-300">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 ring-1 ring-white/15"><Phone size={17} /></span>
                Prefer to call? {site.phone.display}
              </a>
            </Reveal>

            <Stagger className="grid gap-3 sm:grid-cols-2">
              {options.map((o) => (
                <StaggerItem key={o.to}>
                  <Link
                    to={o.to}
                    className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-[background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08]"
                  >
                    <span className="flex items-start justify-between">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-signal-300"><o.icon size={19} /></span>
                      <ArrowUpRight size={18} className="text-slate-500 transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                    </span>
                    <span className="mt-5 block text-[16px] font-semibold">{o.title}</span>
                    <span className="mt-1.5 block text-[14px] leading-relaxed text-slate-400">{o.text}</span>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
}
