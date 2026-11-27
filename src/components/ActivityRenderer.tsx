"use client";
import type { Activity, ActivityValues, Field } from "@/lib/types";
import { Button, Label } from "./ui";

type Row = Record<string, any>;
const rid = () => Math.random().toString(36).slice(2, 8);

export function ActivityRenderer({ activity, values, onChange }: { activity: Activity; values: ActivityValues; onChange: (v: ActivityValues) => void }) {
  const set = (id: string, v: any) => onChange({ ...values, [id]: v });
  return (
    <div className="space-y-9">
      {activity.fields.map((f) => <FieldView key={f.id} f={f} value={values[f.id]} set={(v) => set(f.id, v)} />)}
    </div>
  );
}

function FieldView({ f, value, set }: { f: Field; value: any; set: (v: any) => void }) {
  const lbl = f.label && f.type !== "info" ? <Label hint={f.help}>{f.label}</Label> : null;
  switch (f.type) {
    case "info":
      return <div className="border-l-2 border-clay pl-5"><h3 className="text-2xl">{f.label}</h3>{f.help && <p className="mt-2 text-ink-2 text-[0.95rem] max-w-2xl">{f.help}</p>}</div>;
    case "text":
      return <div>{lbl}<input className="input" value={value ?? ""} onChange={(e) => set(e.target.value)} /></div>;
    case "longtext":
      return <div>{lbl}<textarea className="input" value={value ?? ""} onChange={(e) => set(e.target.value)} /></div>;
    case "date":
      return <div>{lbl}<input type="date" className="input max-w-[14rem]" value={value ?? ""} onChange={(e) => set(e.target.value)} /></div>;
    case "single":
      return (
        <fieldset><legend className="mb-2 text-sm font-medium">{f.label}</legend>{f.help && <p className="text-[0.8rem] text-ink-3 -mt-1 mb-2">{f.help}</p>}
          <div className="space-y-1.5">{f.options!.map((o) => (
            <label key={o} className={`flex gap-3 items-start p-3 border cursor-pointer text-[0.95rem] ${value === o ? "border-moss-deep bg-moss-soft/50" : "border-line hover:border-ink-3"}`}>
              <input type="radio" name={f.id} checked={value === o} onChange={() => set(o)} className="mt-1.5 accent-[#2f4137]" />{o}</label>))}</div></fieldset>
      );
    case "multi": {
      const v: string[] = value ?? [];
      return (
        <fieldset><legend className="mb-2 text-sm font-medium">{f.label}</legend>{f.help && <p className="text-[0.8rem] text-ink-3 -mt-1 mb-2">{f.help}</p>}
          <div className="grid sm:grid-cols-2 gap-1.5">{f.options!.map((o) => (
            <label key={o} className={`flex gap-3 items-start p-3 border cursor-pointer text-[0.95rem] ${v.includes(o) ? "border-moss-deep bg-moss-soft/50" : "border-line hover:border-ink-3"}`}>
              <input type="checkbox" checked={v.includes(o)} onChange={() => set(v.includes(o) ? v.filter((x) => x !== o) : [...v, o])} className="mt-1.5 accent-[#2f4137]" />{o}</label>))}</div></fieldset>
      );
    }
    case "checklist": {
      const v: string[] = value ?? [];
      return (
        <div className="space-y-8">{f.groups!.map((g) => {
          const n = g.items.filter((i) => v.includes(i)).length;
          return (
            <fieldset key={g.title}><legend className="flex w-full justify-between items-baseline mb-3"><span className="text-xl font-serif">{g.title}</span><span className="text-xs text-ink-3">{n} of {g.items.length}</span></legend>
              <div className="space-y-1">{g.items.map((i) => (
                <label key={i} className="flex gap-3 items-start py-2 px-1 cursor-pointer text-[0.95rem] border-b border-line/60 hover:bg-paper-2/60">
                  <input type="checkbox" checked={v.includes(i)} onChange={() => set(v.includes(i) ? v.filter((x) => x !== i) : [...v, i])} className="mt-1.5 accent-[#2f4137]" /><span className={v.includes(i) ? "text-ink" : "text-ink-2"}>{i}</span></label>))}</div></fieldset>
          );
        })}</div>
      );
    }
    case "scale5":
    case "scale10": {
      const max = f.type === "scale5" ? 5 : 10;
      return <div>{lbl}<ScaleRow max={max} value={value} set={set} /></div>;
    }
    case "scaleset": {
      const v: Record<string, number> = value ?? {};
      const labels = f.scaleLabels ?? ["1", "2", "3", "4", "5"];
      const total = f.groups!.reduce((a, g) => a + g.items.length, 0);
      const answered = Object.keys(v).length; const score = Object.values(v).reduce((a, b) => a + b, 0);
      const band = answered === total ? f.scoreBands?.find((b) => score >= b.min && score <= b.max) : null;
      return (
        <div className="space-y-8">
          <p className="text-sm text-ink-3">{labels.map((l, i) => `${i + 1} = ${l}`).join("  ·  ")}</p>
          {f.groups!.map((g, gi) => (
            <div key={g.title}><h3 className="text-xl mb-2">{g.title}</h3>
              <div className="border-t border-line">{g.items.map((it, ii) => {
                const k = `${gi}-${ii}`;
                return (<div key={k} className="py-4 border-b border-line grid md:grid-cols-[1fr_auto] gap-3 items-center"><p className="text-[0.95rem]">{it}</p><ScaleRow max={labels.length} value={v[k]} set={(n) => set({ ...v, [k]: n })} labels={labels} compact /></div>);
              })}</div></div>
          ))}
          <div className="bg-moss-soft p-6" aria-live="polite">
            {band ? (<><p className="eyebrow mb-1">Your reflection — private to you</p><p className="font-serif text-3xl">{score} <span className="text-ink-3 text-lg">/ {labels.length * total}</span> · {band.label}</p><p className="mt-2 text-ink-2 max-w-xl">{band.text}</p></>)
              : <p className="text-sm text-moss-deep">Answer all {total} statements to see a reflective summary ({answered} of {total} so far). This is for your own reflection only.</p>}
          </div>
        </div>
      );
    }
    case "repeater": {
      const rows: Row[] = value ?? [];
      const upd = (id: string, k: string, val: string) => set(rows.map((r) => (r._id === id ? { ...r, [k]: val } : r)));
      return (
        <div>{f.label && <h3 className="text-xl mb-1">{f.label}</h3>}{f.help && <p className="text-[0.85rem] text-ink-3 mb-4 max-w-2xl">{f.help}</p>}
          <div className="space-y-4">{rows.map((r, idx) => (
            <div key={r._id} className="border border-line bg-card p-5">
              <div className="flex justify-between mb-3"><span className="eyebrow">Entry {idx + 1}</span><button className="text-xs text-ink-3 hover:text-clay cursor-pointer" onClick={() => set(rows.filter((x) => x._id !== r._id))}>Remove</button></div>
              <div className="grid gap-4 sm:grid-cols-2">{f.columns!.map((c) => (
                <div key={c.id} className={c.type === "longtext" ? "sm:col-span-2" : ""}><Label>{c.label}</Label>
                  {c.type === "longtext" ? <textarea className="input !min-h-20" value={r[c.id] ?? ""} onChange={(e) => upd(r._id, c.id, e.target.value)} />
                    : <input type={c.type === "date" ? "date" : "text"} className="input" value={r[c.id] ?? ""} onChange={(e) => upd(r._id, c.id, e.target.value)} />}</div>))}</div>
            </div>))}</div>
          <Button variant="secondary" size="sm" className="mt-4" onClick={() => set([...rows, { _id: rid(), ...(f.columns!.some((c) => c.type === "date") ? Object.fromEntries(f.columns!.filter((c) => c.type === "date").map((c) => [c.id, new Date().toISOString().slice(0, 10)])) : {}) }])}>+ {f.addLabel ?? "Add entry"}</Button>
        </div>
      );
    }
  }
  return null;
}

function ScaleRow({ max, value, set, labels, compact }: { max: number; value?: number; set: (n: number) => void; labels?: string[]; compact?: boolean }) {
  return (
    <div className="flex gap-1.5 flex-wrap" role="radiogroup">
      {Array.from({ length: max }, (_, i) => i + 1).map((n) => (
        <button key={n} type="button" role="radio" aria-checked={value === n} aria-label={labels ? `${n} ${labels[n - 1]}` : String(n)} title={labels?.[n - 1]} onClick={() => set(n)}
          className={`${compact ? "w-10 h-10" : "w-11 h-11"} border text-sm cursor-pointer transition-colors ${value === n ? "bg-moss-deep text-paper border-moss-deep" : "border-line bg-card hover:border-moss"}`}>{n}</button>
      ))}
    </div>
  );
}
