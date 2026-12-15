import SectionHeader from "../ui/SectionHeader";
import Button from "../ui/Button";
import IlloCard from "../ui/IlloCard";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";
import { LaptopIllo, CameraIllo, ServerIllo, NetworkIllo, AccessoriesIllo } from "../illustrations";

const tiles = [
  { title: "Laptops & desktops", text: "Business laptops, desktops and workstations — configured and ready for your team.", tag: "Business computing", illo: LaptopIllo, to: "/it-products/computing", cls: "lg:col-span-3", size: "lg" },
  { title: "CCTV & surveillance", text: "Cameras and recording systems, planned and professionally installed.", tag: "Security", illo: CameraIllo, to: "/it-products/surveillance", cls: "lg:col-span-3", size: "lg" },
  { title: "Servers & storage", text: "On-premises servers and storage for your applications and data.", tag: "Data & storage", illo: ServerIllo, to: "/it-products/servers-storage", cls: "lg:col-span-2" },
  { title: "Networking", text: "Routers, switches and the network infrastructure that connects it all.", tag: "Connectivity", illo: NetworkIllo, to: "/it-products/networking", cls: "lg:col-span-2" },
  { title: "IT accessories", text: "Monitors, keyboards, mice, docking and the peripherals that complete every desk.", tag: "Peripherals", illo: AccessoriesIllo, to: "/it-products/computing#accessories", cls: "sm:col-span-2 lg:col-span-2" },
];

export default function ItShowcase() {
  return (
    <section className="bg-slate-50 py-24 sm:py-28" aria-labelledby="it-title">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            accent="signal"
            eyebrow="IT products & infrastructure"
            titleId="it-title" title="The equipment your business runs on"
            description="We help you choose the right hardware, then supply, install and configure it — so it works properly from the first day."
          />
          <Reveal delay={0.1} className="shrink-0">
            <Button to="/contact?type=quote" variant="dark" arrow>Request a quote</Button>
          </Reveal>
        </div>

        <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {tiles.map((t) => (
            <StaggerItem key={t.title} className={t.cls}>
              <IlloCard {...t} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
