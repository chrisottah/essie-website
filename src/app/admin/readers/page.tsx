"use client";
import { Badge, fmtDate } from "@/components/ui";
import { seedReaders } from "@/lib/content/site";
import { AH, Table } from "../_ui";
export default function Readers() {
  return (
    <div><AH title="Readers" sub="Account and entitlement management only." />
      <div className="border border-moss/40 bg-moss-soft p-5 mb-8 text-sm text-moss-deep max-w-2xl"><p className="font-medium mb-1">Workbook content is private</p><p>There is deliberately no way to open a reader's answers, journal or child profile from this area — no view, search, download or review function exists.</p></div>
      <Table head={["Reader ID", "Joined", "Source", "Entitlement", "Last active", ""]}>{seedReaders.map((r) => (
        <tr key={r.id}><td className="font-mono text-xs">{r.id}</td><td>{fmtDate(r.joined)}</td><td>{r.source}</td><td><Badge tone={r.entitlement === "Active" ? "good" : "bad"}>{r.entitlement}</Badge></td><td>{r.lastActive}</td><td className="text-ink-3 text-xs">Workbook: hidden</td></tr>))}</Table>
    </div>
  );
}
