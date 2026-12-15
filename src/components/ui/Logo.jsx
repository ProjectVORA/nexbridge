import { Link } from "react-router-dom";
import { site } from "../../data/site";

/** Stacked-layers mark: software (blue) on top of infrastructure (cyan). */
export function LogoMark({ className = "h-9 w-9" }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#070c1f" />
      <path d="M8 11.5 16 7l8 4.5-8 4.5z" fill="#4a5cff" />
      <path d="m8 16 8 4.5 8-4.5" fill="none" stroke="#6f80ff" strokeWidth="2" strokeLinejoin="round" />
      <path d="m8 20.5 8 4.5 8-4.5" fill="none" stroke="#22d3ee" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export default function Logo({ tone = "light", onClick }) {
  const dark = tone === "dark";
  return (
    <Link to="/" onClick={onClick} className="flex shrink-0 items-center gap-2.5" aria-label={`${site.name} — home`}>
      <LogoMark className={`h-9 w-9 ${dark ? "ring-1 ring-white/10 rounded-[9px]" : ""}`} />
      <span className={`font-display text-[19px] font-semibold tracking-tight ${dark ? "text-white" : "text-ink"}`}>
        StackBerg<span className={dark ? "text-signal-300" : "text-brand-600"}>AI</span>
      </span>
    </Link>
  );
}
