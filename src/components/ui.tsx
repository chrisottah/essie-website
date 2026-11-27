"use client";
import Link from "next/link";
import type { ReactNode, ButtonHTMLAttributes } from "react";

export const gbp = (n: number) => `£${n.toFixed(2)}`;
export const fmtDate = (iso?: string) => iso ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—";

export function Container({ children, className = "", narrow = false }: { children: ReactNode; className?: string; narrow?: boolean }) {
  return <div className={`mx-auto w-full px-5 sm:px-8 ${narrow ? "max-w-3xl" : "max-w-6xl"} ${className}`}>{children}</div>;
}

type BtnProps = { variant?: "primary" | "secondary" | "ghost" | "danger"; size?: "sm" | "md"; href?: string } & ButtonHTMLAttributes<HTMLButtonElement>;
export function Button({ variant = "primary", size = "md", href, className = "", ...p }: BtnProps) {
  const base = "inline-flex items-center justify-center gap-2 font-medium tracking-wide transition-colors rounded-[2px] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer";
  const sz = size === "sm" ? "text-[0.8rem] px-3.5 py-1.5" : "text-sm px-6 py-3";
  const v = {
    primary: "bg-moss-deep text-paper hover:bg-ink",
    secondary: "border border-moss-deep/60 text-moss-deep hover:bg-moss-soft",
    ghost: "text-moss-deep hover:bg-moss-soft",
    danger: "border border-clay/50 text-clay hover:bg-clay-soft",
  }[variant];
  const cls = `${base} ${sz} ${v} ${className}`;
  if (href) return <Link href={href} className={cls}>{p.children}</Link>;
  return <button className={cls} {...p} />;
}

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "good" | "warn" | "bad" }) {
  const t = { neutral: "bg-paper-2 text-ink-2", good: "bg-moss-soft text-moss-deep", warn: "bg-clay-soft text-clay", bad: "bg-clay/15 text-clay" }[tone];
  return <span className={`inline-block text-[0.7rem] tracking-wide px-2 py-0.5 rounded-[2px] ${t}`}>{children}</span>;
}

export function PageHeader({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <div className="pt-16 pb-10 sm:pt-24 sm:pb-14">
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h1 className="text-4xl sm:text-5xl max-w-3xl">{title}</h1>
      {children && <div className="mt-5 max-w-2xl text-lg text-ink-2">{children}</div>}
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`bg-card border border-line rounded-[2px] ${className}`}>{children}</div>;
}

export function Label({ children, hint, htmlFor }: { children: ReactNode; hint?: string; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="block mb-1.5">
      <span className="text-sm font-medium text-ink">{children}</span>
      {hint && <span className="block text-[0.8rem] text-ink-3 font-normal">{hint}</span>}
    </label>
  );
}

export function TextInput({ label, hint, ...p }: { label: string; hint?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = p.id ?? `f-${label.replace(/\W+/g, "-").toLowerCase()}`;
  return <div><Label htmlFor={id} hint={hint}>{label}</Label><input id={id} className="input" {...p} /></div>;
}

/** Typographic book cover — no imagery needed for the prototype. */
export function BookCover({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const w = { sm: "w-28", md: "w-48", lg: "w-64 sm:w-72" }[size];
  return (
    <div className={`${w} aspect-[2/3] bg-moss-deep text-paper relative shadow-[0_24px_40px_-18px_rgba(29,36,32,.55)] flex flex-col justify-between p-[9%]`} aria-label="Book cover placeholder: Autism Self-Help Guide">
      <div className="absolute left-0 top-0 bottom-0 w-[5%] bg-black/20" />
      <p className="text-[0.55em] sm:text-[0.6em] tracking-[0.25em] uppercase opacity-70" style={{ fontSize: size === "lg" ? "0.7rem" : "0.5rem" }}>Essie Rewane</p>
      <div>
        <div className="w-8 h-px bg-clay mb-4" />
        <p className="font-serif leading-[1.05]" style={{ fontSize: size === "lg" ? "2.2rem" : size === "md" ? "1.5rem" : "1rem" }}>Autism<br />Self-Help<br />Guide</p>
      </div>
      <p className="opacity-70 font-serif italic" style={{ fontSize: size === "lg" ? "0.85rem" : "0.6rem" }}>For parents &amp; carers</p>
    </div>
  );
}

export function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`bg-paper-2 border border-line flex items-end p-4 text-[0.72rem] tracking-wider uppercase text-ink-3 ${className}`}
      style={{ backgroundImage: "repeating-linear-gradient(135deg, transparent 0 14px, rgba(74,96,84,.06) 14px 15px)" }}>{label}</div>
  );
}

export function ProgressBar({ value, max }: { value: number; max: number }) {
  const pct = max ? Math.round((value / max) * 100) : 0;
  return <div className="h-1 bg-line rounded-full overflow-hidden" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><div className="h-full bg-moss transition-all" style={{ width: `${pct}%` }} /></div>;
}

export function Empty({ children }: { children: ReactNode }) {
  return <div className="border border-dashed border-line p-8 text-center text-ink-3 text-sm">{children}</div>;
}
