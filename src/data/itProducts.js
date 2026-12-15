import { Laptop, Monitor, Cpu, Keyboard, Cctv, Video, ShieldCheck, Settings2, Server, HardDrive, Router, Cable, Network } from "lucide-react";


/**
 * IT product categories. Brands and model ranges are intentionally not
 * listed — add them only once supplier relationships are confirmed.
 */
export const itCategories = [
  {
    slug: "computing",
    name: "Computing Equipment",
    icon: Laptop,
    tagline: "The right machine for every desk.",
    summary:
      "Business laptops, desktops and workstations selected for how your team actually works — supplied, set up and ready to use.",
    items: [
      { icon: Laptop, name: "Business laptops", text: "Portable machines for staff who travel, work hybrid or move between sites." },
      { icon: Monitor, name: "Desktop computers", text: "Dependable everyday systems for offices, front desks and shared workstations." },
      { icon: Cpu, name: "Workstations", text: "Higher-performance systems for design, engineering, data and other demanding work." },
      { icon: Keyboard, name: "Computer accessories", text: "Monitors, keyboards, mice, docking and the peripherals that complete each desk." },
    ],
    included: [
      "Help choosing the right specification for each role",
      "Operating system and software setup",
      "Delivery and installation at your premises",
      "Ongoing hardware support and troubleshooting",
    ],
    usedFor: ["Setting up a new office", "Replacing ageing machines", "Equipping new joiners", "Specialist and design teams"],
  },
  {
    slug: "surveillance",
    name: "Security & Surveillance",
    icon: Cctv,
    tagline: "Clear coverage of the places that matter.",
    summary:
      "CCTV cameras and video surveillance systems planned for your premises, professionally installed and configured so your recordings are there when you need them.",
    items: [
      { icon: Cctv, name: "CCTV cameras", text: "Indoor and outdoor cameras positioned to cover entrances, work areas and assets." },
      { icon: Video, name: "Video surveillance systems", text: "Recording and viewing systems sized for the number of cameras and how long you keep footage." },
      { icon: ShieldCheck, name: "Security equipment", text: "Supporting security hardware to protect your people, premises and stock." },
      { icon: Settings2, name: "Installation & configuration", text: "Cabling, mounting, setup and testing — handed over working, with your team shown how to use it." },
    ],
    included: [
      "Site visit to plan camera positions and coverage",
      "Supply of cameras, recorders and accessories",
      "Cabling, mounting and installation",
      "Configuration, testing and handover",
    ],
    usedFor: ["Offices and reception areas", "Retail stores and stockrooms", "Warehouses and factory floors", "Schools, clinics and campuses"],
  },
  {
    slug: "servers-storage",
    name: "Servers & Storage",
    icon: Server,
    tagline: "A dependable foundation for your business data.",
    summary:
      "Physical servers and storage solutions to run your applications and keep business data safe — installed, configured and supported on your premises.",
    items: [
      { icon: Server, name: "Physical servers", text: "On-premises servers to host your business applications, files and shared services." },
      { icon: HardDrive, name: "Storage solutions", text: "Storage to keep growing business data organised, accessible and protected." },
      { icon: Settings2, name: "Server setup", text: "Installation, rack mounting and configuration for your applications and users." },
    ],
    included: [
      "Requirement assessment for users, applications and data",
      "Supply of server and storage hardware",
      "Installation, rack mounting and configuration",
      "Maintenance and technical support",
    ],
    usedFor: ["Hosting business applications", "Central file storage", "Growing data requirements", "Replacing ageing servers"],
  },
  {
    slug: "networking",
    name: "Networking & Infrastructure",
    icon: Router,
    tagline: "Fast, stable connectivity across your workplace.",
    summary:
      "Routers, switches and network infrastructure designed around your premises — installed neatly, configured properly and supported after go-live.",
    items: [
      { icon: Router, name: "Routers", text: "Reliable internet and inter-site connectivity for your office." },
      { icon: Network, name: "Switches", text: "Wired connections for computers, cameras, phones and other devices." },
      { icon: Cable, name: "Networking equipment", text: "Racks, cabling and accessories that hold your network together." },
      { icon: Settings2, name: "Network infrastructure", text: "Planned, installed and documented network layouts for offices and sites." },
    ],
    included: [
      "Survey of your premises and connectivity needs",
      "Supply of routers, switches and networking equipment",
      "Cabling, installation and network setup",
      "Configuration, testing and ongoing support",
    ],
    usedFor: ["New office fit-outs", "Office moves and expansions", "Fixing slow or unreliable networks", "Connecting CCTV and devices"],
  },
];

export const getCategory = (slug) => itCategories.find((c) => c.slug === slug);
