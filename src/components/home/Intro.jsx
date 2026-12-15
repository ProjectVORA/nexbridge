import { AnimatedText } from "../ui/AnimatedText";
import { Link } from "react-router-dom";
import { AppWindow, Laptop, Network, Headphones, ArrowRight } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";

const pillars = [
  { icon: AppWindow, title: "Software", text: "Ticketing, HRMS, inventory and project management systems.", to: "/software" },
  { icon: Laptop, title: "Hardware", text: "Business laptops, desktops, workstations and accessories.", to: "/it-products/computing" },
  { icon: Network, title: "Infrastructure", text: "Servers, storage, networking and CCTV surveillance.", to: "/it-products" },
  { icon: Headphones, title: "Support", text: "Installation, configuration, troubleshooting and AMC.", to: "/it-services" },
];

export default function Intro() {
  return (
    <section className="bg-white py-24 sm:py-28" aria-labelledby="intro-title">
      <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
        <Reveal>
          <p className="eyebrow text-brand-600"><span aria-hidden="true" className="h-px w-6 bg-brand-500" />Who we are</p>
          <h2 id="intro-title" className="mt-4 text-[clamp(1.9rem,3.6vw,2.9rem)] font-semibold leading-[1.1] text-ink">
            <AnimatedText text="One technology partner. Everything your business needs." />
          </h2>
          <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-slate-600">
            <p>
              We are a business technology and IT solutions company. We build the software that helps organisations run their daily operations, and we supply, install and support the hardware and infrastructure that software runs on.
            </p>
          </div>
          <Link to="/about" className="mt-8 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-600 hover:text-brand-700">
            More about us <ArrowRight size={16} />
          </Link>
        </Reveal>

        <Stagger className="grid gap-4 sm:grid-cols-2">
          {pillars.map((p, i) => (
            <StaggerItem key={p.title} className={i % 2 === 1 ? "sm:translate-y-8" : ""}>
              <Link
                to={p.to}
                className="group block h-full rounded-[var(--radius-card)] border border-slate-200 bg-white p-6 shadow-[var(--shadow-card)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[var(--shadow-lift)]"
              >
                <span className={`grid h-11 w-11 place-items-center rounded-xl ${i === 0 ? "bg-brand-50 text-brand-600" : "bg-cyan-50 text-signal-600"}`}>
                  <p.icon size={21} />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-ink">{p.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{p.text}</p>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
