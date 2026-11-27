"use client";
import { Badge, fmtDate } from "@/components/ui";
import { useApp } from "@/lib/store";
import { AH, Stat, Table } from "../_ui";
export default function Newsletter() {
  const { s, unsubscribe } = useApp(); const sub = s.subscribers.filter((x) => x.status === "Subscribed").length;
  return (
    <div><AH title="Newsletter" sub="Marketing consent is separate from accounts and purchases. Every subscriber has a consent record." />
      <div className="grid sm:grid-cols-3 gap-4 mb-8"><Stat label="Subscribed" value={sub} /><Stat label="Unsubscribed" value={s.subscribers.length - sub} /><Stat label="Consent records" value={s.subscribers.length} /></div>
      <Table head={["Email", "Consent given", "Source", "Status", ""]}>{s.subscribers.map((x) => <tr key={x.id}><td>{x.email}</td><td>{fmtDate(x.consentAt)}</td><td>{x.source}</td><td><Badge tone={x.status === "Subscribed" ? "good" : "neutral"}>{x.status}</Badge></td><td>{x.status === "Subscribed" && <button className="text-clay cursor-pointer" onClick={() => unsubscribe(x.id)}>Unsubscribe</button>}</td></tr>)}</Table>
    </div>
  );
}
