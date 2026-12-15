import { LayoutGrid, Search, Bell, Settings2 } from "lucide-react";

/**
 * Browser-style window used for product interface previews.
 * Previews show illustrative sample data only.
 */
export function BrowserFrame({ url = "app", className = "", children }) {
  return (
    <div className={`@container overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-window)] ring-1 ring-ink/5 ${className}`}>
      <div className="flex h-8 items-center gap-2 border-b border-slate-200/80 bg-slate-50 px-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        </span>
        <span className="mx-auto flex h-5 w-1/2 max-w-[260px] items-center justify-center rounded-md bg-white text-[10px] font-medium text-slate-400 ring-1 ring-slate-200">
          {url}
        </span>
        <span className="w-[42px]" aria-hidden="true" />
      </div>
      {children}
    </div>
  );
}

/** App chrome: icon rail + top bar. `nav` is a list of lucide icons. */
export function AppShell({ title, nav = [], active = 0, action, children }) {
  return (
    <div className="flex min-h-0 text-ink">
      <aside className="hidden w-12 shrink-0 flex-col items-center gap-2 border-r border-slate-100 bg-slate-50/60 py-3 @md:flex" aria-hidden="true">
        <span className="mb-2 grid h-7 w-7 place-items-center rounded-lg bg-navy-900 text-white"><LayoutGrid size={14} /></span>
        {nav.map((Icon, i) => (
          <span key={i} className={`grid h-7 w-7 place-items-center rounded-lg ${i === active ? "bg-brand-100 text-brand-700" : "text-slate-400"}`}>
            <Icon size={14} />
          </span>
        ))}
        <span className="mt-auto grid h-7 w-7 place-items-center rounded-lg text-slate-400"><Settings2 size={14} /></span>
      </aside>
      <div className="min-w-0 flex-1">
        <div className="flex h-11 items-center justify-between gap-3 border-b border-slate-100 px-4">
          <p className="truncate font-display text-[13px] font-semibold">{title}</p>
          <div className="flex items-center gap-2">
            <span className="hidden h-6 w-36 items-center gap-1.5 rounded-md bg-slate-100 px-2 text-[10px] text-slate-400 @lg:flex" aria-hidden="true">
              <Search size={11} /> Search
            </span>
            <Bell size={13} className="text-slate-400" aria-hidden="true" />
            {action}
          </div>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}

export function Pill({ tone = "slate", children }) {
  const tones = {
    slate: "bg-slate-100 text-slate-600",
    blue: "bg-brand-50 text-brand-700",
    cyan: "bg-cyan-50 text-cyan-700",
    green: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
    red: "bg-rose-50 text-rose-700",
  };
  return <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-semibold ${tones[tone]}`}>{children}</span>;
}

export function Avatar({ initials, tone = 0 }) {
  const tones = ["bg-brand-100 text-brand-700", "bg-cyan-100 text-cyan-800", "bg-amber-100 text-amber-800", "bg-emerald-100 text-emerald-800", "bg-rose-100 text-rose-700"];
  return <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[8px] font-bold ${tones[tone % tones.length]}`}>{initials}</span>;
}

export function Stat({ label, value, hint, tone = "ink" }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-3">
      <p className="text-[10px] font-medium text-slate-500">{label}</p>
      <p className={`mt-1 font-display text-[18px] font-semibold leading-none ${tone === "brand" ? "text-brand-600" : tone === "amber" ? "text-amber-600" : "text-ink"}`}>{value}</p>
      {hint && <p className="mt-1 text-[9.5px] text-slate-400">{hint}</p>}
    </div>
  );
}
