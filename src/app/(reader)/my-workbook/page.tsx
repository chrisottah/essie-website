"use client";
import Link from "next/link";
import { Badge, Card, ProgressBar, Button } from "@/components/ui";
import { useApp, activityStatus, chapterProgress, totalActivities } from "@/lib/store";
import { allActivities, chapters } from "@/lib/content/workbook";
import { fmtDate } from "@/components/ui";

export default function Dashboard() {
  const { s, toast } = useApp();
  const done = allActivities.filter((a) => s.progress[a.id]?.completed).length;
  const started = allActivities.filter((a) => activityStatus(s, a.id) !== "Not started").length;
  const last = Object.entries(s.progress).sort((a, b) => (b[1].updatedAt ?? "").localeCompare(a[1].updatedAt ?? ""))[0];
  const lastAct = last && allActivities.find((a) => a.id === last[0]);
  const digital = s.entitlements.some((e) => e.digitalBook);
  return (
    <div className="space-y-12">
      <div><p className="eyebrow mb-3">Welcome{s.session.name ? `, ${s.session.name}` : ""}</p><h1 className="text-4xl sm:text-5xl">Your private workbook</h1>
        <p className="mt-4 text-ink-2 max-w-xl">A quiet place to reflect, record and return. Nothing here is graded, and only you can see what you write.</p></div>
      <div className="grid md:grid-cols-3 gap-5">
        <Card className="p-6 md:col-span-2">
          <p className="eyebrow mb-2">{lastAct ? "Continue where you left off" : "Begin"}</p>
          <h2 className="text-2xl">{lastAct ? lastAct.title : "Chapter 1 — My Child's Autism Profile"}</h2>
          {lastAct && <p className="text-sm text-ink-3 mt-1">Chapter {lastAct.chapter.number} · edited {fmtDate(last[1].updatedAt)}</p>}
          <div className="mt-5"><Button href={`/my-workbook/chapters/${lastAct ? lastAct.chapter.slug : chapters[0].slug}`}>{lastAct ? "Continue" : "Start"}</Button></div>
        </Card>
        <Card className="p-6"><p className="eyebrow mb-2">Overall</p><p className="font-serif text-4xl">{done}<span className="text-ink-3 text-xl"> / {totalActivities}</span></p><p className="text-sm text-ink-3 mb-4">activities marked complete · {started} started</p><ProgressBar value={done} max={totalActivities} /></Card>
      </div>
      {digital && <Card className="p-6 flex flex-wrap items-center justify-between gap-4"><div><p className="eyebrow mb-1">Your digital edition</p><p className="text-ink-2 text-sm">Delivery mode is configurable (online reader or protected PDF).</p></div><Button variant="secondary" onClick={() => toast("Prototype: the live site serves the book here")}>Open book</Button></Card>}
      <div className="grid md:grid-cols-2 gap-5">
        <Link href="/my-workbook/journal" className="block border border-line p-6 hover:bg-card"><h3 className="text-2xl">Private journal</h3><p className="text-sm text-ink-2 mt-2">{s.journal.length} entries · free writing, any time.</p></Link>
        <Link href="/my-workbook/progress" className="block border border-line p-6 hover:bg-card"><h3 className="text-2xl">Your progress</h3><p className="text-sm text-ink-2 mt-2">A gentle overview. Revisiting is part of the process.</p></Link>
      </div>
      <div>
        <h2 className="text-2xl mb-5">Chapters</h2>
        <div className="border-t border-ink">{chapters.map((c) => { const p = chapterProgress(s, c.activities.map((a) => a.id)); return (
          <Link key={c.slug} href={`/my-workbook/chapters/${c.slug}`} className="flex items-center gap-5 py-4 border-b border-line hover:bg-card px-1">
            <span className="font-serif text-ink-3 w-7">{String(c.number).padStart(2, "0")}</span><span className="flex-1">{c.title}</span>
            {c.awaitingManuscript ? <Badge tone="warn">Awaiting manuscript</Badge> : <span className="text-xs text-ink-3 w-28 text-right">{p.done}/{p.total} complete</span>}</Link>); })}</div>
      </div>
    </div>
  );
}
