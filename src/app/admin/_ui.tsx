import type { ReactNode } from "react";
export const AH = ({ title, sub, children }: { title: string; sub?: string; children?: ReactNode }) => (
  <div className="flex flex-wrap justify-between items-end gap-4 mb-8"><div><h1 className="text-3xl sm:text-4xl">{title}</h1>{sub && <p className="text-ink-2 mt-2 max-w-2xl text-[0.95rem]">{sub}</p>}</div><div className="flex gap-2">{children}</div></div>
);
export const Table = ({ head, children }: { head: string[]; children: ReactNode }) => (
  <div className="overflow-x-auto border border-line bg-card"><table className="w-full text-sm"><thead><tr className="text-left text-ink-3 text-xs uppercase tracking-wider border-b border-line">{head.map((h) => <th key={h} className="px-4 py-3 font-medium whitespace-nowrap">{h}</th>)}</tr></thead><tbody className="[&_td]:px-4 [&_td]:py-3 [&_tr]:border-b [&_tr]:border-line/60 [&_tr:last-child]:border-0">{children}</tbody></table></div>
);
export const Stat = ({ label, value, note }: { label: string; value: string | number; note?: string }) => (
  <div className="bg-card border border-line p-5"><p className="text-xs uppercase tracking-wider text-ink-3">{label}</p><p className="font-serif text-4xl mt-1">{value}</p>{note && <p className="text-xs text-ink-3 mt-1">{note}</p>}</div>
);
