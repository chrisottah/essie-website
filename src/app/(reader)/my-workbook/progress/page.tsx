"use client";
import Link from "next/link";
import { Badge, ProgressBar } from "@/components/ui";
import { activityStatus, useApp } from "@/lib/store";
import { chapters } from "@/lib/content/workbook";
export default function Progress() {
  const { s } = useApp();
  return (
    <div className="max-w-3xl"><p className="eyebrow mb-3">Only visible to you</p><h1 className="text-4xl">Your progress</h1>
      <p className="mt-4 text-ink-2">There is no score and no deadline. Many activities are meant to be revisited as things change.</p>
      <div className="mt-10 space-y-10">{chapters.filter((c) => c.activities.length).map((c) => { const d = c.activities.filter((a) => s.progress[a.id]?.completed).length; return (
        <div key={c.slug}><div className="flex justify-between items-baseline mb-2"><Link href={`/my-workbook/chapters/${c.slug}`} className="text-xl font-serif hover:text-moss">{c.number}. {c.title}</Link><span className="text-xs text-ink-3">{d}/{c.activities.length}</span></div><ProgressBar value={d} max={c.activities.length} />
          <ul className="mt-3 text-sm space-y-1">{c.activities.map((a) => { const st = activityStatus(s, a.id); const n = Array.isArray(s.responses[a.id]?.abc) ? (s.responses[a.id]!.abc as any[]).length : 0; return <li key={a.id} className="flex justify-between text-ink-2"><span>{a.title}{n ? <span className="text-ink-3"> · {n} saved entries</span> : null}</span><Badge tone={st === "Completed" ? "good" : st === "In progress" ? "warn" : "neutral"}>{st}</Badge></li>; })}</ul></div>); })}</div>
    </div>
  );
}
