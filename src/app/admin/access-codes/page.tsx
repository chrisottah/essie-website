"use client";
import { useState } from "react";
import { Badge, Button, fmtDate } from "@/components/ui";
import { useApp } from "@/lib/store";
import { AH, Table } from "../_ui";
export default function Codes() {
  const { s, generateCodes, revokeCode, toast } = useApp(); const [n, setN] = useState(10); const [batch, setBatch] = useState("Batch " + (new Date().getMonth() + 1));
  const csv = () => { const b = new Blob(["code,batch,status\n" + s.codes.map((c) => `${c.code},${c.batch},${c.status}`).join("\n")], { type: "text/csv" }); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "access-codes.csv"; a.click(); };
  return (
    <div><AH title="Access codes" sub="For physical copies sold outside the website. One redemption per code; creation, redemption and revocation are tracked."><Button variant="secondary" size="sm" onClick={csv}>Export CSV</Button></AH>
      <div className="flex flex-wrap gap-3 items-end bg-card border border-line p-5 mb-8"><div><label className="text-xs text-ink-3 block mb-1">How many</label><input type="number" min={1} max={500} className="input !w-24" value={n} onChange={(e) => setN(+e.target.value)} /></div><div><label className="text-xs text-ink-3 block mb-1">Batch name</label><input className="input" value={batch} onChange={(e) => setBatch(e.target.value)} /></div><Button onClick={() => { generateCodes(n, batch); toast(`${n} codes generated`); }}>Generate codes</Button></div>
      <Table head={["Code", "Batch", "Created", "Status", "Redeemed", ""]}>{s.codes.map((c) => (
        <tr key={c.id}><td className="font-mono text-xs">{c.code}</td><td>{c.batch}</td><td>{fmtDate(c.createdAt)}</td><td><Badge tone={c.status === "Unused" ? "good" : c.status === "Redeemed" ? "neutral" : "bad"}>{c.status}</Badge></td><td>{fmtDate(c.redeemedAt)}</td><td>{c.status === "Unused" && <button className="text-clay cursor-pointer" onClick={() => revokeCode(c.id)}>Revoke</button>}</td></tr>))}</Table>
    </div>
  );
}
