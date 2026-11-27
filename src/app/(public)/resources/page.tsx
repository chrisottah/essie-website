"use client";
import { useState } from "react";
import { Container, PageHeader } from "@/components/ui";
import { useApp } from "@/lib/store";
export default function Resources() {
  const { s } = useApp(); const [cat, setCat] = useState("All");
  const pub = s.articles.filter((a) => a.status === "Published");
  const cats = ["All", ...Array.from(new Set(pub.map((a) => a.category)))];
  const list = pub.filter((a) => cat === "All" || a.category === cat);
  return (
    <Container>
      <PageHeader eyebrow="Resources" title="Articles and guides">Short, practical reading for parents and carers. Managed from the admin area.</PageHeader>
      <div className="flex gap-2 flex-wrap mb-8">{cats.map((c) => <button key={c} onClick={() => setCat(c)} className={`text-sm px-4 py-1.5 border cursor-pointer ${cat === c ? "bg-moss-deep text-paper border-moss-deep" : "border-line text-ink-2 hover:border-ink-3"}`}>{c}</button>)}</div>
      <div className="border-t border-ink">
        {list.map((a) => (
          <article key={a.id} className="grid sm:grid-cols-[9rem_1fr] gap-2 sm:gap-8 py-8 border-b border-line">
            <p className="text-sm text-ink-3">{new Date(a.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}<br /><span className="uppercase tracking-wider text-[0.68rem] text-moss">{a.category}</span></p>
            <div><h2 className="text-2xl sm:text-3xl">{a.title}</h2><p className="mt-2 text-ink-2 max-w-2xl">{a.excerpt}</p></div>
          </article>
        ))}
      </div>
    </Container>
  );
}
