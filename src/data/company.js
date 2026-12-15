import {
  Wrench, Settings2, Network, Cctv, Server, LifeBuoy, ShieldCheck, FileCheck2,
  Layers, Building2, Puzzle, Handshake, TrendingUp,
  Search, Lightbulb, Rocket, Headphones,
  Briefcase, HeartPulse, GraduationCap, Store, Factory, Users,
} from "lucide-react";


/* ── IT services ─────────────────────────────────────────── */
export const itServices = [
  { slug: "hardware-installation", icon: Wrench, title: "Hardware installation", text: "Computers, peripherals and equipment delivered, installed and tested at your premises." },
  { slug: "system-configuration", icon: Settings2, title: "System configuration", text: "Operating systems, user accounts and software set up so machines are ready to work." },
  { slug: "network-setup", icon: Network, title: "Network setup", text: "Routers, switches and cabling installed and configured for reliable connectivity." },
  { slug: "cctv-installation", icon: Cctv, title: "CCTV installation", text: "Cameras planned, mounted, cabled and configured, with recording tested before handover." },
  { slug: "server-setup", icon: Server, title: "Server setup", text: "Servers and storage installed, rack-mounted and configured for your applications." },
  { slug: "troubleshooting", icon: LifeBuoy, title: "IT troubleshooting", text: "Diagnosis and repair when hardware, systems or networks stop working as they should." },
  { slug: "maintenance-support", icon: ShieldCheck, title: "Maintenance & technical support", text: "Routine checks and hands-on support that keep your systems healthy." },
  { slug: "amc", icon: FileCheck2, title: "Annual maintenance contracts", text: "A yearly agreement covering maintenance and support for your IT equipment." },
];

/* ── Why choose us (positioning only — no unverified claims) ─ */
export const whyUs = [
  { icon: Layers, title: "Software and hardware from one partner", text: "Your business systems and the equipment they run on come from the same team — no juggling separate vendors." },
  { icon: Building2, title: "Multiple business solutions under one roof", text: "Ticketing, HR, inventory and project management, alongside computing, networking, servers and CCTV." },
  { icon: Puzzle, title: "Technology planned as a whole", text: "We look at your software, hardware and infrastructure together, so each part supports the others." },
  { icon: Handshake, title: "Professional implementation and support", text: "We install, configure and hand over working systems — and stay available when you need help." },
  { icon: TrendingUp, title: "Solutions that grow with you", text: "Start with what you need today and add users, equipment or new systems as your business expands." },
];

/* ── Working process ─────────────────────────────────────── */
export const processSteps = [
  { icon: Search, title: "Understand requirements", text: "We learn how your business works, what's slowing you down and what you need to achieve." },
  { icon: Lightbulb, title: "Recommend solutions", text: "We propose the right mix of software, hardware and services — clearly explained, with no unnecessary extras." },
  { icon: Rocket, title: "Implementation", text: "We supply, install, configure and set up everything, then hand over working systems to your team." },
  { icon: Headphones, title: "Support & maintenance", text: "We stay on hand for troubleshooting, maintenance and annual support as your needs change." },
];

/* ── Industries ──────────────────────────────────────────── */
export const industries = [
  {
    slug: "corporate",
    tag: "Offices & teams",
    icon: Briefcase,
    name: "Corporate offices",
    summary: "Reliable computers, networks and the systems to manage people, projects and internal requests.",
    needs: ["Equipping and onboarding staff quickly", "Stable office network and connectivity", "Organised HR, project and IT support processes"],
    software: ["hrms", "project-management", "ticketing"],
    infrastructure: ["computing", "networking", "surveillance"],
  },
  {
    slug: "healthcare",
    tag: "Clinics & hospitals",
    icon: HeartPulse,
    name: "Healthcare",
    summary: "Dependable IT for clinics and hospitals, where downtime affects patient care.",
    needs: ["Computers and networks that stay available", "Secure storage for important data", "Managing staff, shifts and supplies"],
    software: ["hrms", "inventory", "ticketing"],
    infrastructure: ["computing", "servers-storage", "surveillance"],
  },
  {
    slug: "education",
    tag: "Schools & colleges",
    icon: GraduationCap,
    name: "Education",
    summary: "Computer labs, campus networks and CCTV for schools and colleges — with the systems to run administration.",
    needs: ["Computer labs that are ready for class", "Campus-wide connectivity", "Safety across buildings and entrances"],
    software: ["hrms", "ticketing", "inventory"],
    infrastructure: ["computing", "networking", "surveillance"],
  },
  {
    slug: "retail",
    tag: "Shops & chains",
    icon: Store,
    name: "Retail",
    summary: "Stock control, staff management and in-store security for shops and retail chains.",
    needs: ["Stock records that match the shelf", "Store staff attendance and leave", "Camera coverage for counters and stockrooms"],
    software: ["inventory", "hrms"],
    infrastructure: ["surveillance", "computing", "networking"],
  },
  {
    slug: "manufacturing",
    tag: "Plants & warehouses",
    icon: Factory,
    name: "Manufacturing",
    summary: "Inventory, projects and workforce management, backed by networks and surveillance across the plant.",
    needs: ["Tracking materials and finished goods", "Coordinating production projects", "Coverage across floors, yards and stores"],
    software: ["inventory", "project-management", "hrms"],
    infrastructure: ["networking", "servers-storage", "surveillance"],
  },
  {
    slug: "smb",
    tag: "Growing teams",
    icon: Users,
    name: "Small & medium businesses",
    summary: "One partner for everything IT — without needing a large in-house IT team.",
    needs: ["Getting set up without an IT department", "Simple systems that can grow", "Someone to call when things go wrong"],
    software: ["ticketing", "hrms", "inventory", "project-management"],
    infrastructure: ["computing", "networking", "surveillance"],
  },
];
