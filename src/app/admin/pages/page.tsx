"use client";
import { useState } from "react";
import { Badge, Button, Label } from "@/components/ui";
import { useApp } from "@/lib/store";
import { AH, Table } from "../_ui";
export default function Pages() {
  const { s, setHomeHeadline, toast } = useApp(); const [h, setH] = useState(s.homeHeadline);
  return (
    <div><AH title="Pages" sub="Edit routine website content without a developer. Try changing the homepage headline." />
      <div className="bg-card border border-line p-6 mb-8 max-w-2xl space-y-3"><h2 className="text-2xl">Homepage headline</h2><div><Label>Headline</Label><textarea className="input !min-h-20" value={h} onChange={(e) => setH(e.target.value)} /></div><div className="flex gap-3"><Button onClick={() => { setHomeHeadline(h); toast("Published — see the homepage"); }}>Publish</Button><Button variant="secondary" href="/">View homepage</Button></div></div>
      <Table head={["Page", "Route", "Status"]}>{[["Home", "/"], ["About Essie", "/about"], ["My Work", "/my-work"], ["Neurodivergence Revived", "/neurodivergence-revived"], ["Speaking", "/speaking"], ["Contact", "/contact"], ["Privacy", "/privacy"], ["Terms", "/terms"], ["Shipping & returns", "/shipping-returns"]].map(([t, r]) => <tr key={r}><td>{t}</td><td className="font-mono text-xs">{r}</td><td><Badge tone="good">Published</Badge></td></tr>)}</Table>
      <p className="text-xs text-ink-3 mt-3">Full rich-text editing (TipTap), SEO fields and image management arrive with the live CMS.</p>
    </div>
  );
}
