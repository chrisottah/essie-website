"use client";
import { useState } from "react";
import { Button, Empty, Label, fmtDate } from "@/components/ui";
import { useApp } from "@/lib/store";
import type { JournalEntry } from "@/lib/types";
export default function Journal() {
  const { s, saveJournal, deleteJournal, toast } = useApp(); const [ed, setEd] = useState<JournalEntry | null>(null);
  const start = () => { const n = new Date().toISOString(); setEd({ id: `j${Date.now()}`, createdAt: n, updatedAt: n, title: "", body: "" }); };
  return (
    <div className="max-w-3xl">
      <div className="flex justify-between items-end mb-10"><div><p className="eyebrow mb-3">Private</p><h1 className="text-4xl">Journal</h1></div>{!ed && <Button onClick={start}>New entry</Button>}</div>
      {ed && (
        <div className="bg-card border border-line p-6 mb-10 space-y-4">
          <div><Label>Title (optional)</Label><input className="input" value={ed.title} onChange={(e) => setEd({ ...ed, title: e.target.value })} /></div>
          <div><Label>What is on your mind?</Label><textarea className="input !min-h-48" autoFocus value={ed.body} onChange={(e) => setEd({ ...ed, body: e.target.value })} /></div>
          <div className="flex gap-3"><Button disabled={!ed.body.trim()} onClick={() => { saveJournal({ ...ed, updatedAt: new Date().toISOString() }); setEd(null); toast("Entry saved"); }}>Save entry</Button><Button variant="ghost" onClick={() => setEd(null)}>Cancel</Button></div>
        </div>
      )}
      {s.journal.length === 0 && !ed ? <Empty>No entries yet. This space is yours alone.</Empty> : (
        <div className="border-t border-ink">{s.journal.map((j) => (
          <article key={j.id} className="py-7 border-b border-line"><div className="flex justify-between gap-4"><div><p className="text-xs text-ink-3">{fmtDate(j.createdAt)}</p><h2 className="text-2xl mt-1">{j.title || "Untitled"}</h2></div>
            <div className="text-sm flex gap-4 text-ink-3"><button className="hover:text-moss cursor-pointer" onClick={() => setEd(j)}>Edit</button><button className="hover:text-clay cursor-pointer" onClick={() => deleteJournal(j.id)}>Delete</button></div></div>
            <p className="mt-3 text-ink-2 whitespace-pre-line">{j.body}</p></article>))}</div>
      )}
    </div>
  );
}
