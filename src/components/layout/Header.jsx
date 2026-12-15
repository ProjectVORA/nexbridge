import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X, Phone } from "lucide-react";

import Logo from "../ui/Logo";
import Button from "../ui/Button";
import { mainNav, site } from "../../data/site";
import { softwareProducts } from "../../data/software";
import { itCategories } from "../../data/itProducts";

const menus = {
  software: softwareProducts.map((p) => ({ to: `/software/${p.slug}`, icon: p.icon, title: p.label, text: p.tagline })),
  hardware: itCategories.map((c) => ({ to: `/it-products/${c.slug}`, icon: c.icon, title: c.name, text: c.tagline })),
};

export default function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(null); // desktop dropdown id
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation (adjusting state during render, not in an effect)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const solid = scrolled || open !== null;
  // The homepage hero is light, so use dark text there even before scrolling.
  const onLight = solid || pathname === "/";
  const show = (id) => { clearTimeout(closeTimer.current); setOpen(id); };
  const hide = () => { closeTimer.current = setTimeout(() => setOpen(null), 120); };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        solid ? "border-b border-slate-200/80 bg-white/90 shadow-[0_8px_30px_-12px_rgb(11_18_32/0.15)] backdrop-blur-xl" : "border-b border-transparent bg-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <Logo tone={onLight ? "light" : "dark"} />

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const hasMenu = Boolean(item.kind);
              const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
              const linkCls = `relative flex h-10 items-center gap-1 rounded-full px-3.5 text-[14px] font-semibold transition-colors ${
                onLight
                  ? active ? "text-brand-700" : "text-slate-700 hover:text-ink"
                  : active ? "text-white" : "text-slate-300 hover:text-white"
              }`;
              return (
                <li key={item.to} className="relative" onMouseEnter={hasMenu ? () => show(item.kind) : undefined} onMouseLeave={hasMenu ? hide : undefined}>
                  {hasMenu ? (
                    <div className="flex items-center">
                      <NavLink to={item.to} className={linkCls}>{item.label}</NavLink>
                      <button
                        type="button"
                        aria-label={`Show ${item.label} menu`}
                        aria-expanded={open === item.kind}
                        aria-controls={`menu-${item.kind}`}
                        onClick={() => setOpen(open === item.kind ? null : item.kind)}
                        className={`-ml-2.5 grid h-8 w-7 place-items-center rounded-full ${onLight ? "text-slate-500 hover:text-ink" : "text-slate-400 hover:text-white"}`}
                      >
                        <ChevronDown size={15} className={`transition-transform duration-200 ${open === item.kind ? "rotate-180" : ""}`} />
                      </button>
                    </div>
                  ) : (
                    <NavLink to={item.to} className={linkCls}>{item.label}</NavLink>
                  )}

                  <AnimatePresence>
                    {hasMenu && open === item.kind && (
                      <motion.div
                        id={`menu-${item.kind}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-1/2 top-full w-[720px] -translate-x-1/2 pt-3"
                      >
                        <DesktopMenu item={item} links={menus[item.kind]} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:block">
            <Button to="/contact" size="sm" variant={onLight ? "primary" : "light"} arrow>
              Talk to Our Team
            </Button>
          </span>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className={`grid h-10 w-10 place-items-center rounded-full lg:hidden ${onLight ? "text-ink hover:bg-slate-100" : "text-white hover:bg-white/10"}`}
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      <AnimatePresence>{mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}</AnimatePresence>
    </header>
  );
}

function DesktopMenu({ item, links }) {
  const isSoftware = item.kind === "software";
  return (
    <div className="grid grid-cols-[1fr_220px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[var(--shadow-lift)]">
      <ul className="grid grid-cols-2 gap-1 p-3">
        {links.map((l) => {
          const Icon = l.icon;
          return (
            <li key={l.to}>
              <Link to={l.to} className="group flex gap-3 rounded-xl p-3 transition-colors hover:bg-slate-50">
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${isSoftware ? "bg-brand-50 text-brand-600" : "bg-cyan-50 text-signal-600"}`}>
                  <Icon size={18} />
                </span>
                <span>
                  <span className="block text-[14px] font-semibold text-ink">{l.title}</span>
                  <span className="mt-0.5 line-clamp-2 text-[12.5px] leading-snug text-slate-500">{l.text}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className={`flex flex-col justify-between p-5 ${isSoftware ? "bg-brand-50/70" : "bg-slate-50"}`}>
        <div>
          <p className="text-[14px] font-semibold text-ink">{item.intro.title}</p>
          <p className="mt-1.5 text-[13px] leading-snug text-slate-600">{item.intro.text}</p>
        </div>
        <div className="mt-6 space-y-2">
          <Link to={item.to} className="flex items-center gap-1.5 text-[13px] font-semibold text-brand-700 hover:text-brand-600">
            View overview <ArrowRight size={14} />
          </Link>
          {isSoftware ? (
            <Link to="/contact?type=demo" className="flex items-center gap-1.5 text-[13px] font-semibold text-slate-700 hover:text-ink">
              Request a demo <ArrowRight size={14} />
            </Link>
          ) : (
            <Link to="/it-services" className="flex items-center gap-1.5 text-[13px] font-semibold text-slate-700 hover:text-ink">
              IT services & AMC <ArrowRight size={14} />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

function MobileMenu({ onClose }) {
  const [expanded, setExpanded] = useState(null);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[60] lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
    >
      <div className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 32, stiffness: 320 }}
        className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl"
      >
        <div className="flex h-[72px] items-center justify-between border-b border-slate-100 px-5">
          <Logo onClick={onClose} />
          <button type="button" onClick={onClose} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-slate-100">
            <X size={22} />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            <li><MobileLink to="/" onClick={onClose}>Home</MobileLink></li>
            {mainNav.map((item) => {
              if (!item.kind) return <li key={item.to}><MobileLink to={item.to} onClick={onClose}>{item.label}</MobileLink></li>;
              const isOpen = expanded === item.kind;
              return (
                <li key={item.to}>
                  <div className="flex items-center">
                    <MobileLink to={item.to} onClick={onClose} className="flex-1">{item.label}</MobileLink>
                    <button
                      type="button"
                      onClick={() => setExpanded(isOpen ? null : item.kind)}
                      aria-expanded={isOpen}
                      aria-label={`Show ${item.label} pages`}
                      className="grid h-11 w-11 place-items-center rounded-xl text-slate-500 hover:bg-slate-50"
                    >
                      <ChevronDown size={18} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                  </div>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden pl-3"
                      >
                        {menus[item.kind].map((l) => (
                          <li key={l.to}>
                            <Link to={l.to} onClick={onClose} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] text-slate-700 hover:bg-slate-50">
                              <l.icon size={17} className={item.kind === "software" ? "text-brand-600" : "text-signal-600"} />
                              {l.title}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
            <li><MobileLink to="/contact" onClick={onClose}>Contact</MobileLink></li>
          </ul>
        </nav>

        <div className="space-y-3 border-t border-slate-100 p-5">
          <Button to="/contact?type=demo" onClick={onClose} className="w-full" arrow>Request a Software Demo</Button>
          <Button to="/contact?type=quote" onClick={onClose} variant="outline" className="w-full">Enquire About IT Products</Button>
          <a href={site.phone.href} className="flex items-center justify-center gap-2 pt-1 text-sm font-semibold text-slate-600">
            <Phone size={15} /> {site.phone.display}
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

function MobileLink({ to, onClick, className = "", children }) {
  return (
    <NavLink
      to={to}
      end={to === "/"}
      onClick={onClick}
      className={({ isActive }) =>
        `block rounded-xl px-3 py-3 text-[17px] font-semibold ${isActive ? "bg-brand-50 text-brand-700" : "text-ink hover:bg-slate-50"} ${className}`
      }
    >
      {children}
    </NavLink>
  );
}
