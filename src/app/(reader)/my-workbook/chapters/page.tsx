"use client";
import Link from "next/link";
import { Badge, ProgressBar } from "@/components/ui";
import { useApp, chapterProgress } from "@/lib/store";
import { chapters } from "@/lib/content/workbook";
export default function Chapters() {
  const { s } = useApp();
  return (
    <div><h1 className="text-4xl mb-10">Chapters</h1>
      <div className="grid sm:grid-cols-2 gap-px bg-line border border-line">{chapters.map((c) => { const p = chapterProgress(s, c.activities.map((a) => a.id)); return (
        <Link key={c.slug} href={`/my-workbook/chapters/${c.slug}`} className="bg-paper hover:bg-card p-7 block">
          <p className="eyebrow mb-3">Chapter {c.number}</p><h2 className="text-2xl">{c.title}</h2><p className="mt-2 text-sm text-ink-2 min-h-10">{c.summary}</p>
          <div className="mt-5">{c.awaitingManuscript ? <Badge tone="warn">Awaiting manuscript</Badge> : <><ProgressBar value={p.done} max={p.total} /><p className="text-xs text-ink-3 mt-2">{p.started} started · {p.done} of {p.total} complete</p></>}</div></Link>); })}</div>
    </div>
  );
}
