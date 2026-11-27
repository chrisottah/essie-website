"use client";
import { useApp } from "@/lib/store";
import { AH, Table } from "../_ui";
export default function Settings() {
  const { s } = useApp();
  return (
    <div><AH title="Settings & audit" sub="Sensitive administrative actions are logged." />
      <div className="grid md:grid-cols-2 gap-6 mb-10 max-w-3xl text-sm">{[["Primary domain", "essierewane.com (to be confirmed)"], ["Currency", "GBP (£) · UK-first"], ["Delivery rate", "£3.50 UK standard (placeholder)"], ["Payments", "Provider-neutral · Stripe to be evaluated"], ["Email", "Transactional + optional newsletter"], ["Digital delivery", "Decision pending — configurable per product"]].map(([k, v]) => <div key={k} className="border-t border-line pt-3"><p className="text-xs uppercase tracking-wider text-ink-3">{k}</p><p className="mt-1">{v}</p></div>)}</div>
      <h2 className="text-2xl mb-4">Audit log</h2><Table head={["When", "Who", "Action"]}>{s.audit.map((l) => <tr key={l.id}><td className="whitespace-nowrap">{l.at}</td><td>{l.actor}</td><td>{l.action}</td></tr>)}</Table>
    </div>
  );
}
