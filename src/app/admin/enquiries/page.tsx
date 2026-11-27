"use client";
import { Badge, Button, fmtDate } from "@/components/ui";
import { useApp } from "@/lib/store";
import { AH } from "../_ui";
export default function Enquiries() {
  const { s, setEnquiryStatus } = useApp();
  return (
    <div><AH title="Enquiries" sub="Messages from the contact and speaking forms." />
      <div className="space-y-4 max-w-3xl">{s.enquiries.map((e) => (
        <div key={e.id} className="bg-card border border-line p-5"><div className="flex justify-between gap-4"><div><p className="font-medium">{e.name} <span className="text-ink-3 font-normal">· {e.email}</span></p><p className="text-xs text-ink-3">{fmtDate(e.at)} · {e.topic}</p></div><Badge tone={e.status === "New" ? "warn" : "neutral"}>{e.status}</Badge></div>
          <p className="mt-3 text-ink-2 text-sm">{e.message}</p><div className="mt-4 flex gap-2"><Button size="sm" variant="secondary" onClick={() => setEnquiryStatus(e.id, "Replied")}>Mark replied</Button><Button size="sm" variant="ghost" onClick={() => setEnquiryStatus(e.id, "Archived")}>Archive</Button></div></div>))}</div>
    </div>
  );
}
