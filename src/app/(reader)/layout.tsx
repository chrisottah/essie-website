"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useApp } from "@/lib/store";
import { Button, Container } from "@/components/ui";
import { Wordmark } from "@/components/chrome";

const NAV = [
  { href: "/my-workbook", label: "Overview", exact: true }, { href: "/my-workbook/chapters", label: "Chapters" },
  { href: "/my-workbook/journal", label: "Journal" }, { href: "/my-workbook/progress", label: "Progress" }, { href: "/my-workbook/settings", label: "Settings" },
];

export default function ReaderLayout({ children }: { children: ReactNode }) {
  const { s, ready, logout, hasWorkbook } = useApp(); const path = usePathname();
  let body = children;
  if (ready && s.session.role === "visitor") body = <Gate title="Sign in to your workbook" text="Your workbook is private to your account."><Button href="/login">Sign in</Button><Button href="/register" variant="secondary">Create account</Button></Gate>;
  else if (ready && s.session.role === "admin") body = <Gate title="Reader workbooks are private" text="Administrators cannot open, search or download any reader's responses. This is enforced on the server, not just hidden in the interface."><Button href="/admin">Back to admin</Button></Gate>;
  else if (ready && !hasWorkbook) body = <Gate title="Unlock your workbook" text="Workbook access is included with every edition of the Autism Self-Help Guide."><Button href="/redeem-code">Redeem an access code</Button><Button href="/books/autism-self-help-guide" variant="secondary">Buy the book</Button></Gate>;
  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-paper sticky top-0 z-30">
        <Container className="h-16 flex items-center justify-between gap-6">
          <div className="flex items-center gap-8"><Wordmark /><span className="hidden sm:inline eyebrow !text-ink-3">My workbook</span></div>
          <nav className="hidden md:flex gap-6 text-[0.85rem]" aria-label="Workbook">{NAV.map((n) => { const on = n.exact ? path === n.href : path.startsWith(n.href); return <Link key={n.href} href={n.href} className={on ? "text-moss border-b border-moss" : "text-ink-2 hover:text-moss"}>{n.label}</Link>; })}</nav>
          <div className="flex gap-4 text-[0.85rem] text-ink-2"><Link href="/" className="hover:text-moss">Website</Link>{s.session.role !== "visitor" && <button onClick={logout} className="hover:text-ink cursor-pointer">Sign out</button>}</div>
        </Container>
        <nav className="md:hidden flex overflow-x-auto gap-5 px-5 pb-2 text-[0.85rem] border-t border-line pt-2" aria-label="Workbook mobile">{NAV.map((n) => <Link key={n.href} href={n.href} className={`whitespace-nowrap ${(n.exact ? path === n.href : path.startsWith(n.href)) ? "text-moss" : "text-ink-2"}`}>{n.label}</Link>)}</nav>
      </header>
      <Container className="py-10 sm:py-14 pb-32">{!ready ? <p className="text-ink-3">Loading…</p> : body}</Container>
    </div>
  );
}
function Gate({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return <div className="max-w-lg mx-auto text-center py-20"><h1 className="text-4xl">{title}</h1><p className="mt-4 text-ink-2">{text}</p><div className="mt-8 flex gap-3 justify-center">{children}</div></div>;
}
