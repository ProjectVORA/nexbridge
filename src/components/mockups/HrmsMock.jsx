import { Users, CalendarCheck, CalendarDays, Wallet, UserPlus } from "lucide-react";
import { AppShell, Avatar, Pill } from "./MockShell";

const week = [
  { d: "Mon", v: 92 }, { d: "Tue", v: 88 }, { d: "Wed", v: 95 }, { d: "Thu", v: 90 }, { d: "Fri", v: 84 }, { d: "Sat", v: 70 },
];
const leave = [
  { n: "Priya S.", t: "Casual leave · 2 days", s: ["Pending", "amber"], a: ["PS", 2] },
  { n: "Arjun M.", t: "Sick leave · 1 day", s: ["Approved", "green"], a: ["AM", 1] },
  { n: "Neha R.", t: "Earned leave · 5 days", s: ["Approved", "green"], a: ["NR", 4] },
];
const depts = [
  { n: "Operations", v: 42 }, { n: "Sales", v: 28 }, { n: "Finance", v: 12 }, { n: "HR", v: 6 },
];

export default function HrmsMock() {
  const present = 86;
  const circ = 2 * Math.PI * 26;
  return (
    <AppShell title="People Overview" nav={[Users, CalendarCheck, CalendarDays, Wallet, UserPlus]} active={1}>
      <div className="grid gap-2.5 @md:grid-cols-[150px_1fr]">
        <div className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 @md:flex-col @md:items-start">
          <p className="text-[10px] font-medium text-slate-500 @md:order-first">Today's attendance</p>
          <div className="relative h-16 w-16">
            <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90" aria-hidden="true">
              <circle cx="32" cy="32" r="26" fill="none" stroke="#eef1ff" strokeWidth="7" />
              <circle cx="32" cy="32" r="26" fill="none" stroke="#3245f0" strokeWidth="7" strokeLinecap="round" strokeDasharray={`${(present / 100) * circ} ${circ}`} />
            </svg>
            <span className="absolute inset-0 grid place-items-center font-display text-[14px] font-semibold">{present}%</span>
          </div>
          <p className="text-[10px] text-slate-500">76 of 88 present</p>
        </div>
        <div className="rounded-xl border border-slate-100 p-3">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-medium text-slate-500">Attendance this week</p>
            <Pill tone="blue">%</Pill>
          </div>
          <div className="mt-2 flex h-[64px] items-end gap-2">
            {week.map((w) => (
              <div key={w.d} className="flex flex-1 flex-col items-center gap-1">
                <div className="w-full rounded-t-md bg-gradient-to-t from-brand-600 to-brand-400" style={{ height: `${(w.v / 100) * 52}px` }} />
                <span className="text-[9px] text-slate-400">{w.d}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-2.5 grid gap-2.5 @md:grid-cols-[1fr_150px]">
        <div className="rounded-xl border border-slate-100">
          <p className="border-b border-slate-100 px-3 py-2 text-[10px] font-medium text-slate-500">Leave requests</p>
          {leave.map((l) => (
            <div key={l.n} className="flex items-center gap-2.5 px-3 py-1.5 text-[11px]">
              <Avatar initials={l.a[0]} tone={l.a[1]} />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold">{l.n}</span>
                <span className="block truncate text-[9.5px] text-slate-400">{l.t}</span>
              </span>
              <Pill tone={l.s[1]}>{l.s[0]}</Pill>
            </div>
          ))}
        </div>
        <div className="hidden rounded-xl border border-slate-100 p-3 @md:block">
          <p className="text-[10px] font-medium text-slate-500">Departments</p>
          <ul className="mt-2 space-y-1.5">
            {depts.map((d) => (
              <li key={d.n} className="text-[10px]">
                <span className="flex justify-between"><span>{d.n}</span><span className="text-slate-400">{d.v}</span></span>
                <span className="mt-0.5 block h-1 rounded-full bg-slate-100"><span className="block h-1 rounded-full bg-signal-500" style={{ width: `${(d.v / 42) * 100}%` }} /></span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AppShell>
  );
}
