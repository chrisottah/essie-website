"use client";
import { useState } from "react";
import { Badge, Button, Label, fmtDate, gbp } from "@/components/ui";
import { useApp } from "@/lib/store";
import type { Order, OrderStatus } from "@/lib/types";
import { AH, Table } from "../_ui";
const STATUSES: OrderStatus[] = ["Pending", "Paid", "Processing", "Dispatched", "Delivered", "Cancelled", "Refunded", "Partially Refunded"];
const tone = (s: OrderStatus) => (s === "Delivered" ? "good" : s === "Dispatched" ? "good" : /Refund|Cancel/.test(s) ? "bad" : "warn") as "good" | "bad" | "warn";
export default function Orders() {
  const { s, setOrderStatus, toast } = useApp(); const [sel, setSel] = useState<Order | null>(null); const [f, setF] = useState("All");
  const cur = sel && s.orders.find((o) => o.id === sel.id);
  const [courier, setCourier] = useState("Royal Mail"); const [track, setTrack] = useState("");
  const list = s.orders.filter((o) => f === "All" || o.status === f);
  return (
    <div><AH title="Orders" sub="Direct physical fulfilment: update dispatch details manually. Digital orders are fulfilled automatically."><select className="input !w-auto" value={f} onChange={(e) => setF(e.target.value)}><option>All</option>{STATUSES.map((x) => <option key={x}>{x}</option>)}</select></AH>
      <Table head={["Order", "Date", "Customer", "Items", "Total", "Status", ""]}>{list.map((o) => (
        <tr key={o.id}><td className="font-medium">{o.id}</td><td>{fmtDate(o.createdAt)}</td><td>{o.customer}<br /><span className="text-xs text-ink-3">{o.email}</span></td><td>{o.items.map((i) => `${i.qty}× ${i.name}`).join(", ")}</td><td>{gbp(o.totalGBP)}</td><td><Badge tone={tone(o.status)}>{o.status}</Badge></td><td><button className="text-moss cursor-pointer" onClick={() => setSel(o)}>Manage</button></td></tr>))}</Table>
      {cur && (
        <div className="fixed inset-0 bg-ink/40 z-40 flex justify-end" onClick={() => setSel(null)}>
          <aside className="bg-paper w-full max-w-md h-full p-7 overflow-y-auto space-y-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between"><h2 className="text-2xl">{cur.id}</h2><button onClick={() => setSel(null)} className="text-ink-3 cursor-pointer">Close</button></div>
            <div className="text-sm space-y-1 text-ink-2"><p>{cur.customer} · {cur.email}</p>{cur.address ? <p>{cur.address}</p> : <p>Digital order — no delivery.</p>}<p>Payment ref {cur.paymentRef} · {gbp(cur.totalGBP)}</p>{cur.tracking && <p>{cur.courier} · {cur.tracking}</p>}</div>
            <div><Label>Status</Label><select className="input" value={cur.status} onChange={(e) => { setOrderStatus(cur.id, e.target.value as OrderStatus); toast(`Status: ${e.target.value}`); }}>{STATUSES.map((x) => <option key={x}>{x}</option>)}</select></div>
            {cur.address && <div className="border border-line p-4 bg-card space-y-3"><p className="font-medium text-sm">Dispatch details</p><div><Label>Courier</Label><input className="input" value={courier} onChange={(e) => setCourier(e.target.value)} /></div><div><Label>Tracking reference</Label><input className="input" value={track} onChange={(e) => setTrack(e.target.value)} /></div>
              <Button size="sm" disabled={!track} onClick={() => { setOrderStatus(cur.id, "Dispatched", { courier, tracking: track, dispatchedAt: new Date().toISOString().slice(0, 10) }); toast("Marked dispatched · customer notified"); }}>Mark dispatched &amp; notify</Button></div>}
            <p className="text-xs text-ink-3">Entitlement is independent of the order record, so refunds and fulfilment never affect workbook content.</p>
          </aside></div>)}
    </div>
  );
}
