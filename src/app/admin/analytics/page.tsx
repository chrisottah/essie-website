"use client";
import { seedAnalytics } from "@/lib/content/site";
import { chapters } from "@/lib/content/workbook";
import { AH, Stat } from "../_ui";
const MIN = 10;
const sup = (n: number) => (n > 0 && n < MIN ? `<${MIN}` : String(n));
export default function Analytics() {
  const a = seedAnalytics; const max = Math.max(...a.chapterEngagement.map((c) => c.started)); const wmax = Math.max(...a.weekly);
  return (
    <div><AH title="Aggregate analytics" sub="Anonymised totals only. Groups smaller than 10 are suppressed so no individual can be identified." />
      <div className="grid sm:grid-cols-3 gap-4"><Stat label="Registered readers" value={a.registeredReaders} /><Stat label="Active entitlements" value={a.activeEntitlements} /><Stat label="Redeemed codes" value={a.redeemedCodes} /></div>
      <div className="grid xl:grid-cols-2 gap-10 mt-12">
        <div><h2 className="text-2xl mb-5">Chapter engagement</h2><div className="space-y-3">{a.chapterEngagement.map((c) => (
          <div key={c.chapter} className="grid grid-cols-[2rem_1fr_6.5rem] gap-3 items-center text-sm"><span className="font-serif text-ink-3">{c.chapter}</span>
            <div className="relative h-5 bg-paper-2" title={chapters[c.chapter - 1].title}><div className="absolute inset-y-0 left-0 bg-moss/35" style={{ width: `${(c.started / max) * 100}%` }} /><div className="absolute inset-y-0 left-0 bg-moss-deep" style={{ width: `${(c.completed / max) * 100}%` }} /></div>
            <span className="text-xs text-ink-3 text-right">{sup(c.started)} / {sup(c.completed)}</span></div>))}</div>
          <p className="text-xs text-ink-3 mt-4"><span className="inline-block w-3 h-3 bg-moss/35 align-middle mr-1" />Started <span className="inline-block w-3 h-3 bg-moss-deep align-middle ml-3 mr-1" />Completed</p></div>
        <div className="space-y-10">
          <div><h2 className="text-2xl mb-5">Weekly active readers</h2><div className="flex items-end gap-3 h-36 border-b border-line">{a.weekly.map((w, i) => <div key={i} className="flex-1 bg-moss/70 relative group" style={{ height: `${(w / wmax) * 100}%` }}><span className="absolute -top-5 left-0 right-0 text-center text-[0.7rem] text-ink-3">{w}</span></div>)}</div><p className="text-xs text-ink-3 mt-2">Last 8 weeks</p></div>
          <div><h2 className="text-2xl mb-4">Most-used activities</h2><div className="border-t border-ink">{a.popular.map((p) => <div key={p.title} className="flex justify-between py-2.5 border-b border-line text-sm"><span>{p.title}</span><span className="text-ink-3">{p.n}</span></div>)}</div></div>
        </div></div>
    </div>
  );
}
