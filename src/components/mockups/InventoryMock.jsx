import { Package, ShoppingCart, Receipt, Truck, BarChart3 } from "lucide-react";
import { AppShell, Pill, Stat } from "./MockShell";

const stock = [
  { sku: "SKU-2201", item: "A4 copier paper (box)", qty: 340, max: 400, s: ["In stock", "green"] },
  { sku: "SKU-1187", item: "Network cable Cat6 (305m)", qty: 18, max: 120, s: ["Low", "amber"] },
  { sku: "SKU-0934", item: "Toner cartridge — black", qty: 6, max: 80, s: ["Reorder", "red"] },
  { sku: "SKU-3310", item: "Packing cartons — medium", qty: 210, max: 300, s: ["In stock", "green"] },
];
const flow = [
  [40, 28], [55, 36], [38, 44], [62, 40], [48, 52], [70, 46], [58, 50],
];

export default function InventoryMock() {
  return (
    <AppShell title="Inventory" nav={[Package, ShoppingCart, Receipt, Truck, BarChart3]}>
      <div className="grid grid-cols-3 gap-2.5">
        <Stat label="Products" value="1,248" hint="Across 3 stores" />
        <Stat label="Low stock" value="12" hint="Below reorder level" tone="amber" />
        <Stat label="Open POs" value="7" hint="3 due this week" tone="brand" />
      </div>
      <div className="mt-2.5 grid gap-2.5 @lg:grid-cols-[1fr_170px]">
        <div className="overflow-hidden rounded-xl border border-slate-100">
          <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50/70 px-3 py-1.5 text-[9.5px] font-semibold uppercase tracking-wide text-slate-400">
            <span className="flex-1">Item</span><span className="hidden w-20 @md:block">Stock</span><span className="w-14 text-right">Status</span>
          </div>
          {stock.map((r) => (
            <div key={r.sku} className="flex items-center gap-3 border-t border-slate-100 px-3 py-2 text-[11px] first:border-t-0">
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{r.item}</span>
                <span className="block font-mono text-[9px] text-slate-400">{r.sku}</span>
              </span>
              <span className="hidden w-20 @md:block">
                <span className="block text-[10px] text-slate-500">{r.qty}</span>
                <span className="mt-0.5 block h-1 rounded-full bg-slate-100">
                  <span className={`block h-1 rounded-full ${r.s[1] === "green" ? "bg-emerald-500" : r.s[1] === "amber" ? "bg-amber-500" : "bg-rose-500"}`} style={{ width: `${Math.max(6, (r.qty / r.max) * 100)}%` }} />
                </span>
              </span>
              <span className="w-14 text-right"><Pill tone={r.s[1]}>{r.s[0]}</Pill></span>
            </div>
          ))}
        </div>
        <div className="hidden rounded-xl border border-slate-100 p-3 @lg:block">
          <p className="text-[10px] font-medium text-slate-500">Stock movement</p>
          <div className="mt-3 flex h-[92px] items-end gap-1.5" aria-hidden="true">
            {flow.map(([i, o], k) => (
              <div key={k} className="flex flex-1 items-end gap-0.5">
                <span className="flex-1 rounded-sm bg-brand-500" style={{ height: `${i}px` }} />
                <span className="flex-1 rounded-sm bg-signal-400" style={{ height: `${o}px` }} />
              </div>
            ))}
          </div>
          <div className="mt-2 flex gap-3 text-[9px] text-slate-500">
            <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-brand-500" />In</span>
            <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-signal-400" />Out</span>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
