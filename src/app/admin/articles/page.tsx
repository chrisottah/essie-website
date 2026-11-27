"use client";
import { useState } from "react";
import { Badge, Button, Label, fmtDate } from "@/components/ui";
import { useApp } from "@/lib/store";
import type { Article } from "@/lib/types";
import { AH, Table } from "../_ui";
export default function Articles() {
  const { s, saveArticle, deleteArticle, toast } = useApp(); const [ed, setEd] = useState<Article | null>(null);
  const blank = (): Article => ({ id: "a" + Date.now(), title: "", excerpt: "", body: "", category: "General", status: "Draft", date: new Date().toISOString().slice(0, 10) });
  return (
    <div><AH title="Articles & resources" sub="Drafts stay hidden; published articles appear on the Resources page."><Button onClick={() => setEd(blank())}>New article</Button></AH>
      {ed && <div className="bg-card border border-line p-6 mb-8 space-y-4 max-w-3xl">
        <div><Label>Title</Label><input className="input" value={ed.title} onChange={(e) => setEd({ ...ed, title: e.target.value })} /></div>
        <div className="grid sm:grid-cols-2 gap-4"><div><Label>Category</Label><input className="input" value={ed.category} onChange={(e) => setEd({ ...ed, category: e.target.value })} /></div><div><Label>Status</Label><select className="input" value={ed.status} onChange={(e) => setEd({ ...ed, status: e.target.value as any })}><option>Draft</option><option>Published</option></select></div></div>
        <div><Label>Excerpt</Label><textarea className="input !min-h-20" value={ed.excerpt} onChange={(e) => setEd({ ...ed, excerpt: e.target.value })} /></div>
        <div><Label>Body</Label><textarea className="input !min-h-40" value={ed.body} onChange={(e) => setEd({ ...ed, body: e.target.value })} /></div>
        <div className="flex gap-3"><Button disabled={!ed.title} onClick={() => { saveArticle(ed); setEd(null); toast("Article saved"); }}>Save</Button><Button variant="ghost" onClick={() => setEd(null)}>Cancel</Button></div></div>}
      <Table head={["Title", "Category", "Date", "Status", ""]}>{s.articles.map((a) => <tr key={a.id}><td className="font-medium">{a.title}</td><td>{a.category}</td><td>{fmtDate(a.date)}</td><td><Badge tone={a.status === "Published" ? "good" : "neutral"}>{a.status}</Badge></td><td className="space-x-4 whitespace-nowrap"><button className="text-moss cursor-pointer" onClick={() => setEd(a)}>Edit</button><button className="text-clay cursor-pointer" onClick={() => deleteArticle(a.id)}>Delete</button></td></tr>)}</Table>
    </div>
  );
}
