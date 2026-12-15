import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { Laptop, Users, Headset, FolderKanban, Cctv, Server, Network, Boxes, Database, Wrench, LifeBuoy } from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

// Board coordinate system (matches the SVG viewBox).
const W = 1200;
const H = 720;
const TILE = 104;
const HUB = { x: 600, y: 410, size: 180 };
const hubL = HUB.x - HUB.size / 2;
const hubR = HUB.x + HUB.size / 2;
const hubB = HUB.y + HUB.size / 2;

const tiles = [
  { icon: Laptop, label: "Laptops & desktops", to: "/it-products/computing", x: 150, y: 170, side: "l", port: 370 },
  { icon: Users, label: "HRMS", to: "/software/hrms", x: 258, y: 320, side: "l", port: 395 },
  { icon: Headset, label: "Ticketing & service desk", to: "/software/ticketing", x: 236, y: 470, side: "l", port: 425 },
  { icon: FolderKanban, label: "Project management", to: "/software/project-management", x: 112, y: 600, side: "l", port: 450 },
  { icon: Cctv, label: "CCTV & surveillance", to: "/it-products/surveillance", x: 1050, y: 170, side: "r", port: 370 },
  { icon: Server, label: "Servers", to: "/it-products/servers-storage", x: 942, y: 320, side: "r", port: 395 },
  { icon: Network, label: "Networking", to: "/it-products/networking", x: 964, y: 470, side: "r", port: 425 },
  { icon: Boxes, label: "Inventory management", to: "/software/inventory", x: 1088, y: 600, side: "r", port: 450 },
  { icon: Database, label: "Storage", to: "/it-products/servers-storage", x: 400, y: 640, side: "b", port: 556 },
  { icon: Wrench, label: "Installation", to: "/it-services", x: 600, y: 650, side: "b", port: 600 },
  { icon: LifeBuoy, label: "Support & AMC", to: "/it-services#amc", x: 800, y: 640, side: "b", port: 644 },
];

function pathFor(t) {
  const h = TILE / 2;
  if (t.side === "l") {
    const sx = t.x + h;
    return `M${sx} ${t.y} C${sx + 150} ${t.y}, ${hubL - 150} ${t.port}, ${hubL} ${t.port}`;
  }
  if (t.side === "r") {
    const sx = t.x - h;
    return `M${sx} ${t.y} C${sx - 150} ${t.y}, ${hubR + 150} ${t.port}, ${hubR} ${t.port}`;
  }
  const sy = t.y - h;
  return `M${t.x} ${sy} C${t.x} ${sy - 80}, ${t.port} ${hubB + 70}, ${t.port} ${hubB}`;
}

const pct = (v, total) => `${(v / total) * 100}%`;

/** A raised, layered "key" with an icon plate — the tile look. */
function Slab({ children, active, hub = false }) {
  return (
    <span className="relative block h-full w-full">
      {/* blue under-glow */}
      <span aria-hidden="true" className={`absolute inset-x-[6%] bottom-[-18%] top-[30%] rounded-[30%] bg-brand-500 blur-[14px] transition-opacity duration-500 ${active ? "opacity-70" : hub ? "opacity-55" : "opacity-25"}`} />
      {/* lower layers give the slab its thickness */}
      <span aria-hidden="true" className="absolute inset-0 translate-y-[16%] rounded-[24%] bg-gradient-to-b from-slate-200 to-slate-300 ring-1 ring-brand-300/40" />
      <span aria-hidden="true" className="absolute inset-0 translate-y-[8%] rounded-[24%] bg-slate-100 ring-1 ring-slate-200" />
      {/* top face */}
      <span className={`absolute inset-0 grid place-items-center rounded-[24%] bg-gradient-to-b from-white to-slate-50 shadow-[inset_0_1px_0_#fff,0_1px_2px_rgb(11_18_32/0.06)] ring-1 transition-[box-shadow] duration-500 ${
        active || hub ? "ring-brand-300" : "ring-slate-200"
      }`}>
        <span className="grid h-[62%] w-[62%] place-items-center rounded-[22%] bg-[radial-gradient(circle,rgb(11_18_32/0.13)_1px,transparent_1.3px)] bg-[length:6px_6px] ring-1 ring-slate-100 @container">
          {children}
        </span>
      </span>
    </span>
  );
}

export default function HubDiagram() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const [hovered, setHovered] = useState(null);
  const [cycle, setCycle] = useState(0);
  const active = hovered ?? (reduce ? null : cycle);

  // Light-up cycle: one connection at a time, paused while hovering.
  useEffect(() => {
    if (reduce || hovered !== null) return;
    const id = setInterval(() => setCycle((c) => (c + 1) % tiles.length), 1600);
    return () => clearInterval(id);
  }, [reduce, hovered]);

  // Gentle 3D tilt that follows the cursor.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-1, 1], [-5, 5]), { stiffness: 80, damping: 18 });
  const rotX = useSpring(useTransform(my, [-1, 1], [4, -4]), { stiffness: 80, damping: 18 });

  const onMove = (e) => {
    if (reduce) return;
    const r = ref.current.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className="relative [perspective:1600px]">
      <motion.nav
        aria-label="Explore what we provide"
        style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, y: 40, rotateX: 18 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 1.2, ease, delay: 0.3 }}
        className="relative mx-auto aspect-[1200/720] w-full max-w-[1200px] max-sm:scale-[1.1]"
      >
        {/* Connection lines */}
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          <defs>
            <filter id="hub-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" />
            </filter>
            <linearGradient id="hub-active" x1="0" x2="1">
              <stop offset="0" stopColor="#3245f0" />
              <stop offset="1" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          {tiles.map((t, i) => {
            const d = pathFor(t);
            const on = active === i;
            return (
              <g key={t.label}>
                {/* glass tube */}
                <motion.path d={d} fill="none" stroke="#dfe4ff" strokeWidth="12" strokeLinecap="round"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, ease, delay: 0.7 + i * 0.05 }} />
                <motion.path d={d} fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, ease, delay: 0.7 + i * 0.05 }} />
                {/* core line */}
                <motion.path d={d} fill="none" stroke={on ? "url(#hub-active)" : "#9aa8ff"} strokeWidth={on ? 2.5 : 1.5} strokeLinecap="round"
                  className="transition-[stroke-width] duration-500"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, ease, delay: 0.8 + i * 0.05 }} />
                {on && <path d={d} fill="none" stroke="#4a5cff" strokeWidth="8" strokeLinecap="round" opacity="0.35" filter="url(#hub-glow)" />}
                {/* data pulse travelling to the hub */}
                {!reduce && (
                  // Hidden until its motion starts, so it never sits at the SVG origin.
                  <g visibility="hidden">
                    <set attributeName="visibility" to="visible" begin={`${1.8 + i * 0.27}s`} />
                    <circle r={on ? 7 : 4} fill={on ? "#22d3ee" : "#6f80ff"} filter="url(#hub-glow)" opacity="0.9">
                      <animateMotion dur={`${2.6 + (i % 4) * 0.45}s`} begin={`${1.8 + i * 0.27}s`} repeatCount="indefinite" path={d} />
                    </circle>
                    <circle r={on ? 3 : 2} fill="#fff">
                      <animateMotion dur={`${2.6 + (i % 4) * 0.45}s`} begin={`${1.8 + i * 0.27}s`} repeatCount="indefinite" path={d} />
                    </circle>
                  </g>
                )}
              </g>
            );
          })}
        </svg>

        {/* Hub */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease, delay: 0.5 }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: pct(HUB.x, W), top: pct(HUB.y, H), width: pct(HUB.size, W), aspectRatio: "1" }}
        >
          {!reduce && <span aria-hidden="true" className="absolute inset-[-14%] animate-ping rounded-[30%] bg-brand-400/10 [animation-duration:3s]" />}
          <Slab hub>
            <svg viewBox="0 0 32 32" className="h-[62cqw] w-[62cqw]" aria-hidden="true">
              <path d="M8 11.5 16 7l8 4.5-8 4.5z" fill="#3245f0" />
              <path d="m8 16 8 4.5 8-4.5" fill="none" stroke="#6f80ff" strokeWidth="2.2" strokeLinejoin="round" />
              <path d="m8 20.5 8 4.5 8-4.5" fill="none" stroke="#06b6d4" strokeWidth="2.2" strokeLinejoin="round" />
            </svg>
          </Slab>
          {/* ports */}
          <span aria-hidden="true" className="absolute -bottom-[3%] left-1/2 flex w-[60%] -translate-x-1/2 justify-between">
            {[0, 1, 2].map((p) => <span key={p} className="h-[0.9cqw] max-h-2 min-h-1 w-[16%] rounded-full bg-brand-500 shadow-[0_0_10px_#4a5cff]" />)}
          </span>
        </motion.div>

        {/* Tiles */}
        {tiles.map((t, i) => {
          const on = active === i;
          return (
            <motion.div
              key={t.label}
              initial={{ opacity: 0, scale: 0.6, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.9 + i * 0.06 }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: pct(t.x, W), top: pct(t.y, H), width: pct(TILE, W), aspectRatio: "1" }}
            >
              <Link
                to={t.to}
                aria-label={t.label}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(null)}
                className={`group relative block h-full w-full rounded-[24%] transition-transform duration-300 ease-out hover:-translate-y-[6%] focus-visible:-translate-y-[6%] ${on ? "-translate-y-[4%]" : ""}`}
              >
                <Slab active={on}>
                  <t.icon className={`h-[48cqw] w-[48cqw] transition-colors duration-500 ${on ? "text-brand-600" : "text-brand-500/80"}`} strokeWidth={1.75} />
                </Slab>
                <span
                  className={`pointer-events-none absolute left-1/2 top-[128%] hidden -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1 text-[12px] font-semibold text-white shadow-lg transition-[opacity,transform] duration-300 sm:block ${
                    on ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
                  }`}
                >
                  {t.label}
                </span>
              </Link>
            </motion.div>
          );
        })}
      </motion.nav>
    </div>
  );
}
