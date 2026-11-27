"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, Card, Label, TextInput } from "@/components/ui";
import { useApp } from "@/lib/store";
export default function Settings() {
  const { s, saveChild, exportData, deleteAccount, toast } = useApp(); const router = useRouter();
  const [c, setC] = useState(s.child ?? { preferredName: "", ageRange: "", note: "" });
  const download = () => { const b = new Blob([exportData()], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "my-workbook-export.json"; a.click(); };
  return (
    <div className="max-w-2xl space-y-12"><h1 className="text-4xl">Account &amp; child profile</h1>
      <Card className="p-7 space-y-4"><h2 className="text-2xl">Your account</h2><p className="text-sm text-ink-2">{s.session.name} · {s.session.email}</p><p className="text-xs text-ink-3">Entitlements: {s.entitlements.map((e) => `${e.source === "order" ? "Purchase" : "Access code"} (${e.ref})`).join(", ") || "none"}</p></Card>
      <Card className="p-7 space-y-4"><h2 className="text-2xl">Child profile</h2><p className="text-sm text-ink-2">One profile per account. Use a preferred name or nickname — no full name or date of birth is needed.</p>
        <TextInput label="Preferred name or nickname" value={c.preferredName} onChange={(e) => setC({ ...c, preferredName: e.target.value })} />
        <div><Label>Age range</Label><select className="input" value={c.ageRange} onChange={(e) => setC({ ...c, ageRange: e.target.value })}><option value="">Prefer not to say</option>{["Under 5", "5–8", "9–12", "13–16", "17–25", "Adult"].map((o) => <option key={o}>{o}</option>)}</select></div>
        <div><Label>Note (optional)</Label><textarea className="input" value={c.note} onChange={(e) => setC({ ...c, note: e.target.value })} /></div>
        <Button onClick={() => { saveChild(c); toast("Profile saved"); }}>Save profile</Button></Card>
      <Card className="p-7 space-y-4"><h2 className="text-2xl">Your data</h2><p className="text-sm text-ink-2">Download everything you have written, or delete your account and all workbook data.</p>
        <div className="flex gap-3 flex-wrap"><Button variant="secondary" onClick={download}>Export my data (JSON)</Button><Button variant="danger" onClick={() => { if (confirm("Delete your account and all workbook data? This cannot be undone.")) { deleteAccount(); router.push("/"); } }}>Delete my account</Button></div></Card>
    </div>
  );
}
