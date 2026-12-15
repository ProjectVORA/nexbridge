import { FolderKanban, ListTodo, GanttChart, MessagesSquare, BarChart3 } from "lucide-react";
import { AppShell, Avatar, Pill } from "./MockShell";

const weeks = ["W1", "W2", "W3", "W4", "W5", "W6"];
const tasks = [
  { name: "Requirements & planning", start: 0, len: 1.5, done: 100, who: ["AK", 0] },
  { name: "Network & cabling", start: 1, len: 2, done: 100, who: ["RS", 1] },
  { name: "Hardware procurement", start: 1.5, len: 2, done: 70, who: ["MP", 2] },
  { name: "Software configuration", start: 3, len: 2, done: 35, who: ["NJ", 3] },
  { name: "Staff onboarding", start: 4.5, len: 1.5, done: 0, who: ["PS", 4] },
];

export default function ProjectMock() {
  return (
    <AppShell
      title="Office Expansion — Phase 2"
      nav={[FolderKanban, ListTodo, GanttChart, MessagesSquare, BarChart3]}
      active={2}
      action={<Pill tone="blue">62% complete</Pill>}
    >
      <div className="grid grid-cols-3 gap-2.5 text-[10px]">
        {[["Tasks done", "18 / 29"], ["Due this week", "5"], ["Team", "7 members"]].map(([k, v]) => (
          <div key={k} className="rounded-xl border border-slate-100 p-2.5">
            <p className="text-slate-500">{k}</p>
            <p className="mt-0.5 font-display text-[14px] font-semibold">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-2.5 rounded-xl border border-slate-100 p-3">
        <div className="grid grid-cols-[minmax(0,130px)_1fr] gap-3">
          <span />
          <div className="grid grid-cols-6 text-[9px] font-semibold text-slate-400">
            {weeks.map((w) => <span key={w}>{w}</span>)}
          </div>
        </div>
        <div className="mt-1.5 space-y-2">
          {tasks.map((t) => (
            <div key={t.name} className="grid grid-cols-[minmax(0,130px)_1fr] items-center gap-3">
              <span className="flex min-w-0 items-center gap-1.5 text-[10.5px] font-medium">
                <Avatar initials={t.who[0]} tone={t.who[1]} />
                <span className="truncate">{t.name}</span>
              </span>
              <div className="relative h-4 rounded bg-[repeating-linear-gradient(90deg,transparent_0,transparent_calc(16.66%-1px),#f1f5f9_calc(16.66%-1px),#f1f5f9_16.66%)]">
                <div
                  className="absolute top-0 h-4 overflow-hidden rounded-md bg-brand-100"
                  style={{ left: `${(t.start / 6) * 100}%`, width: `${(t.len / 6) * 100}%` }}
                >
                  <div className={`h-full rounded-md ${t.done === 100 ? "bg-brand-600" : "bg-brand-500"}`} style={{ width: `${t.done}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-2 text-[9.5px] text-slate-500">
          <span className="h-px flex-1 bg-transparent" />
          <span className="flex items-center gap-1"><span className="h-1.5 w-3 rounded-sm bg-brand-600" />Completed</span>
          <span className="flex items-center gap-1"><span className="h-1.5 w-3 rounded-sm bg-brand-100" />Planned</span>
        </div>
      </div>
    </AppShell>
  );
}
