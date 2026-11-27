"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ActivityRenderer } from "@/components/ActivityRenderer";
import { Badge, Button, Empty } from "@/components/ui";
import { activityStatus, useApp } from "@/lib/store";
import { chapters, findChapter } from "@/lib/content/workbook";
import type { Activity, ActivityValues } from "@/lib/types";

export default function ChapterPage() {
  const { slug } = useParams<{ slug: string }>(); const { s } = useApp();
  const ch = findChapter(slug); const [active, setActive] = useState(0);
  useEffect(() => setActive(0), [slug]);
  if (!ch) return <Empty>Chapter not found.</Empty>;
  const idx = chapters.indexOf(ch); const prev = chapters[idx - 1]; const next = chapters[idx + 1];
  const act = ch.activities[active];
  return (
    <div>
      <Link href="/my-workbook/chapters" className="text-sm text-moss">← All chapters</Link>
      <p className="eyebrow mt-6 mb-3">Chapter {ch.number}</p><h1 className="text-4xl sm:text-5xl max-w-3xl">{ch.title}</h1><p className="mt-3 text-ink-2 max-w-xl">{ch.summary}</p>
      {ch.awaitingManuscript ? (
        <div className="mt-12 border border-dashed border-clay/50 bg-clay-soft/40 p-8 max-w-2xl"><Badge tone="warn">Awaiting manuscript</Badge><p className="mt-4 text-ink-2">This chapter appears in the supplied manuscript, but its activities have not yet been developed. They will be added once Essie confirms them — nothing has been invented in the meantime.</p></div>
      ) : (
        <div className="mt-12 grid lg:grid-cols-[17rem_1fr] gap-10">
          <nav aria-label="Activities" className="lg:sticky lg:top-32 self-start flex lg:flex-col gap-1 overflow-x-auto pb-2">
            {ch.activities.map((a, i) => { const st = activityStatus(s, a.id); return (
              <button key={a.id} onClick={() => setActive(i)} className={`text-left px-4 py-3 border-l-2 whitespace-nowrap lg:whitespace-normal text-sm cursor-pointer ${i === active ? "border-moss-deep bg-card text-ink" : "border-line text-ink-2 hover:bg-card/60"}`}>
                <span className="block">{a.title}</span><span className={`text-[0.7rem] ${st === "Completed" ? "text-moss" : "text-ink-3"}`}>{st}</span></button>); })}
          </nav>
          {act && <ActivityPanel key={act.id} activity={act} />}
        </div>
      )}
      <div className="mt-20 pt-6 border-t border-line flex justify-between text-sm">{prev ? <Link href={`/my-workbook/chapters/${prev.slug}`} className="text-moss">← {prev.title}</Link> : <span />}{next && <Link href={`/my-workbook/chapters/${next.slug}`} className="text-moss">{next.title} →</Link>}</div>
    </div>
  );
}

function ActivityPanel({ activity }: { activity: Activity }) {
  const { s, setResponse, setCompleted, toast } = useApp();
  const [vals, setVals] = useState<ActivityValues>(s.responses[activity.id] ?? {});
  const [state, setState] = useState<"idle" | "saving" | "saved">("idle"); const [at, setAt] = useState<string | null>(null);
  const t = useRef<ReturnType<typeof setTimeout> | null>(null); const first = useRef(true);
  const flush = (v: ActivityValues) => { setResponse(activity.id, v); setState("saved"); setAt(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })); };
  const change = (v: ActivityValues) => { setVals(v); setState("saving"); if (t.current) clearTimeout(t.current); t.current = setTimeout(() => flush(v), 700); };
  useEffect(() => () => { if (t.current) clearTimeout(t.current); }, []);
  useEffect(() => { first.current = false; }, []);
  const prog = s.progress[activity.id]; const done = !!prog?.completed;
  return (
    <section>
      <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
        <div><h2 className="text-3xl">{activity.title}</h2>{prog?.updatedAt && <p className="text-xs text-ink-3 mt-1">Last updated {new Date(prog.updatedAt).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</p>}</div>
        <span className="text-xs text-ink-3" aria-live="polite">{state === "saving" ? "Saving…" : state === "saved" ? `Saved ${at}` : "Autosaves as you type"}</span>
      </div>
      {activity.intro && <p className="text-ink-2 max-w-2xl mb-9 text-[1.02rem]">{activity.intro}</p>}
      {activity.placeholder && <p className="mb-8 text-xs bg-paper-2 border border-line px-3 py-2 inline-block text-ink-3">Prototype structure — to be replaced with the approved manuscript wording.</p>}
      <ActivityRenderer activity={activity} values={vals} onChange={change} />
      <div className="mt-12 pt-6 border-t border-line flex flex-wrap gap-3 items-center">
        <Button onClick={() => { if (t.current) clearTimeout(t.current); flush(vals); toast("Saved"); }}>Save</Button>
        <Button variant={done ? "ghost" : "secondary"} onClick={() => { setCompleted(activity.id, !done); toast(done ? "Marked as in progress" : "Marked complete — you can still edit anytime"); }}>{done ? "✓ Completed · reopen" : "Mark as complete"}</Button>
        <span className="text-xs text-ink-3">Completion is optional. You can return and edit at any time.</span>
      </div>
    </section>
  );
}
