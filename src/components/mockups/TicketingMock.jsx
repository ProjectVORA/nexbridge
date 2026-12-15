import { Inbox, ListChecks, Users, BarChart3, Plus } from "lucide-react";
import { AppShell, Avatar, Pill, Stat } from "./MockShell";

const tickets = [
  { id: "T-1042", subject: "Printer not connecting — 2nd floor", priority: ["High", "red"], who: ["RK", 0], status: ["Open", "blue"] },
  { id: "T-1041", subject: "Laptop setup for new joiner", priority: ["Medium", "amber"], who: ["AS", 1], status: ["In progress", "cyan"] },
  { id: "T-1039", subject: "VPN access request — Sales", priority: ["Low", "slate"], who: ["MP", 2], status: ["In progress", "cyan"] },
  { id: "T-1036", subject: "Email not syncing on phone", priority: ["Medium", "amber"], who: ["RK", 0], status: ["Resolved", "green"] },
  { id: "T-1033", subject: "Camera offline at main gate", priority: ["High", "red"], who: ["NJ", 3], status: ["Resolved", "green"] },
];

export default function TicketingMock() {
  return (
    <AppShell
      title="Service Desk"
      nav={[Inbox, ListChecks, Users, BarChart3]}
      action={<span className="flex h-6 items-center gap-1 rounded-md bg-brand-600 px-2 text-[10px] font-semibold text-white"><Plus size={11} /> New ticket</span>}
    >
      <div className="grid grid-cols-3 gap-2.5">
        <Stat label="Open" value="24" hint="6 high priority" tone="brand" />
        <Stat label="In progress" value="11" hint="Across 4 agents" />
        <Stat label="Resolved" value="58" hint="This week" />
      </div>
      <div className="mt-3 flex gap-1 text-[10px] font-semibold">
        {["All", "Open", "In progress", "Resolved"].map((t, i) => (
          <span key={t} className={`rounded-md px-2 py-1 ${i === 0 ? "bg-ink text-white" : "text-slate-500"}`}>{t}</span>
        ))}
      </div>
      <div className="mt-2 overflow-hidden rounded-xl border border-slate-100">
        {tickets.map((t, i) => (
          <div key={t.id} className={`flex items-center gap-3 px-3 py-2 text-[11px] ${i ? "border-t border-slate-100" : ""} ${i === 0 ? "bg-brand-50/50" : ""}`}>
            <span className="hidden w-12 shrink-0 font-mono text-[10px] text-slate-400 @sm:block">{t.id}</span>
            <span className="min-w-0 flex-1 truncate font-medium">{t.subject}</span>
            <span className="hidden @md:block"><Pill tone={t.priority[1]}>{t.priority[0]}</Pill></span>
            <Avatar initials={t.who[0]} tone={t.who[1]} />
            <span className="w-[68px] text-right"><Pill tone={t.status[1]}>{t.status[0]}</Pill></span>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
