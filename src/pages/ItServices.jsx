import { CalendarClock, ClipboardCheck, Wrench, PhoneCall } from "lucide-react";

import Seo from "../components/ui/Seo";
import Button from "../components/ui/Button";
import SectionHeader from "../components/ui/SectionHeader";
import { Reveal, Stagger, StaggerItem } from "../components/ui/Reveal";
import PageHero from "../components/sections/PageHero";
import ProcessSection from "../components/sections/ProcessSection";
import ContactCta from "../components/sections/ContactCta";
import { itServices } from "../data/company";
import { IlloPanel } from "../components/ui/IlloCard";
import { GearIllo, NetworkIllo, CameraIllo, ServerIllo } from "../components/illustrations";

const groups = [
  { title: "Installation & setup", text: "Getting new equipment and systems working properly from day one.", illo: NetworkIllo, slugs: ["hardware-installation", "system-configuration", "network-setup", "server-setup"] },
  { title: "CCTV installation", text: "Surveillance planned around your premises and installed by our technicians.", illo: CameraIllo, slugs: ["cctv-installation"] },
  { title: "Support & maintenance", text: "Keeping your systems healthy and fixing problems when they arise.", illo: ServerIllo, slugs: ["troubleshooting", "maintenance-support", "amc"] },
];

const amcPoints = [
  { icon: CalendarClock, title: "Planned maintenance", text: "Routine checks scheduled through the year to catch issues early." },
  { icon: Wrench, title: "Technical support", text: "Help with hardware, systems and network problems when they occur." },
  { icon: ClipboardCheck, title: "Defined coverage", text: "A clear agreement listing the equipment and services covered." },
  { icon: PhoneCall, title: "One point of contact", text: "A single team to call instead of separate vendors for each device." },
];

export default function ItServices() {
  const bySlug = Object.fromEntries(itServices.map((s) => [s.slug, s]));
  return (
    <>
      <Seo title="IT Services, Installation & AMC" description="Hardware installation, system configuration, network setup, CCTV installation, server setup, IT troubleshooting, maintenance and annual maintenance contracts." />
      <PageHero
        accent="signal"
        illo={GearIllo}
        crumbs={[{ label: "IT Services" }]}
        eyebrow="IT Services"
        title="Installation, maintenance and support you can rely on"
        description="Our engineers set up your hardware, networks, servers and CCTV — and keep them running with troubleshooting, maintenance and annual maintenance contracts."
        actions={<><Button to="/contact?type=support" size="lg" arrow>Request IT support</Button><Button href="#amc" size="lg" variant="outline-dark">About AMC</Button></>}
      />

      <section className="bg-white py-24 sm:py-28">
        <div className="container-page">
          <SectionHeader accent="signal" eyebrow="What we do" title="Services across the full life of your IT" />
          <div className="mt-16 space-y-20">
            {groups.map((g, gi) => (
              <div key={g.title} className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
                <Reveal className={gi % 2 ? "lg:order-2" : ""}>
                  <IlloPanel illo={g.illo} className="aspect-[4/3] rounded-[var(--radius-panel)]" illoClassName="w-[52%] max-w-[320px]" />
                </Reveal>
                <div>
                  <Reveal>
                    <h2 className="text-[clamp(1.6rem,2.8vw,2.2rem)] font-semibold text-ink">{g.title}</h2>
                    <p className="mt-3 text-[17px] leading-relaxed text-slate-600">{g.text}</p>
                  </Reveal>
                  <Stagger as="ul" className={`mt-8 grid gap-4 ${g.slugs.length > 1 ? "sm:grid-cols-2" : ""}`}>
                    {g.slugs.map((slug) => {
                      const s = bySlug[slug];
                      return (
                        <StaggerItem as="li" key={slug} id={slug} className="scroll-mt-28 rounded-[var(--radius-card)] border border-slate-200 bg-white p-6">
                          <s.icon size={21} className="text-signal-600" />
                          <h3 className="mt-4 font-sans text-[16px] font-semibold text-ink">{s.title}</h3>
                          <p className="mt-1.5 text-[14.5px] leading-relaxed text-slate-600">{s.text}</p>
                        </StaggerItem>
                      );
                    })}
                  </Stagger>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AMC */}
      <section id="amc" className="scroll-mt-20 bg-navy-900 py-24 text-white sm:py-28">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow text-signal-300"><span aria-hidden="true" className="h-px w-6 bg-signal-400" />Annual maintenance contracts</p>
              <h2 className="mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold leading-tight">Year-round care for your IT, under one agreement</h2>
              <p className="mt-5 text-[17px] leading-relaxed text-slate-300">
                An AMC gives you planned maintenance and technical support for your equipment throughout the year — so problems are caught early and you always know who to call.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button to="/contact?type=support" variant="light" arrow>Discuss an AMC</Button>
              </div>
            </Reveal>
            <Stagger className="grid gap-4 sm:grid-cols-2">
              {amcPoints.map((a) => (
                <StaggerItem key={a.title} className="rounded-[var(--radius-card)] border border-white/10 bg-white/[0.04] p-6">
                  <a.icon size={21} className="text-signal-400" />
                  <h3 className="mt-4 font-sans text-[16px] font-semibold">{a.title}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-slate-400">{a.text}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <ProcessSection title="How a service engagement works" description="From the first conversation to long-term support." />
      <ContactCta />
    </>
  );
}
