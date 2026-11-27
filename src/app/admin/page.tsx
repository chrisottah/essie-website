"use client";
import Link from "next/link";
import { useApp } from "@/lib/store";
import { seedAnalytics } from "@/lib/content/site";
import { gbp } from "@/components/ui";
import { AH, Stat } from "./_ui";
export default function Admin() {
  const { s } = useApp();
  const open = s.orders.filter((o) => o.status === "Paid" || o.status === "Processing").length;
  const rev = s.orders.filter((o) => !/Refund|Cancel/.test(o.status)).reduce((a, o) => a + o.totalGBP, 0);
  return (
    <div><AH title="Overview" sub="Orders, accounts, codes and aggregate analytics. Individual workbook responses are never available here." />
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Stat label="Orders to fulfil" value={open} note="Paid or processing" /><Stat label="Revenue (mock)" value={gbp(rev)} /><Stat label="Registered readers" value={seedAnalytics.registeredReaders} /><Stat label="Unused codes" value={s.codes.filter((c) => c.status === "Unused").length} /></div>
      <div className="grid lg:grid-cols-2 gap-8 mt-10">
        <div><h2 className="text-2xl mb-4">Recent orders</h2><div className="border-t border-ink">{s.orders.slice(0, 5).map((o) => <Link href="/admin/orders" key={o.id} className="flex justify-between py-3 border-b border-line text-sm hover:bg-card px-1"><span>{o.id} · {o.customer}</span><span className="text-ink-3">{o.status}</span></Link>)}</div></div>
        <div><h2 className="text-2xl mb-4">New enquiries</h2><div className="border-t border-ink">{s.enquiries.filter((e) => e.status === "New").map((e) => <Link href="/admin/enquiries" key={e.id} className="block py-3 border-b border-line text-sm hover:bg-card px-1"><span className="font-medium">{e.name}</span> · {e.topic}<p className="text-ink-3 truncate">{e.message}</p></Link>)}{!s.enquiries.some((e) => e.status === "New") && <p className="py-3 text-sm text-ink-3">None.</p>}</div></div></div>
    </div>
  );
}
