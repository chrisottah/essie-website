"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useApp } from "@/lib/store";
import { Button, Container, TextInput } from "./ui";

const NAV = [
  { href: "/about", label: "About" }, { href: "/my-work", label: "My Work" }, { href: "/neurodivergence-revived", label: "Neurodivergence Revived" },
  { href: "/books", label: "Books" }, { href: "/resources", label: "Resources" }, { href: "/speaking", label: "Speaking" }, { href: "/contact", label: "Contact" },
];

export function Wordmark() {
  return <Link href="/" className="font-serif text-[1.35rem] tracking-tight text-ink">Essie Rewane</Link>;
}

export function SiteHeader() {
  const { s, logout } = useApp();
  const path = usePathname(); const [open, setOpen] = useState(false);
  const count = s.basket.reduce((a, b) => a + b.qty, 0);
  const acct = s.session.role === "admin" ? { href: "/admin", label: "Admin" } : s.session.role === "reader" ? { href: "/my-workbook", label: "My workbook" } : { href: "/login", label: "Sign in" };
  return (
    <header className="sticky top-0 z-30 bg-paper/90 backdrop-blur border-b border-line">
      <Container className="flex items-center justify-between h-16">
        <Wordmark />
        <nav className="hidden lg:flex items-center gap-7 text-[0.84rem]" aria-label="Primary">
          {NAV.map((n) => <Link key={n.href} href={n.href} className={`hover:text-moss ${path.startsWith(n.href) ? "text-moss border-b border-moss" : "text-ink-2"}`}>{n.label}</Link>)}
        </nav>
        <div className="flex items-center gap-3 text-[0.84rem]">
          <Link href="/basket" className="text-ink-2 hover:text-moss">Basket{count > 0 && <span className="ml-1 text-clay">({count})</span>}</Link>
          <Link href={acct.href} className="hidden sm:inline-block border border-moss-deep/60 text-moss-deep px-3.5 py-1.5 rounded-[2px] hover:bg-moss-soft">{acct.label}</Link>
          {s.session.role !== "visitor" && <button onClick={logout} className="hidden sm:block text-ink-3 hover:text-ink cursor-pointer">Sign out</button>}
          <button className="lg:hidden p-2 -mr-2 cursor-pointer" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span className="block w-5 h-px bg-ink mb-1.5" /><span className="block w-5 h-px bg-ink mb-1.5" /><span className="block w-5 h-px bg-ink" />
          </button>
        </div>
      </Container>
      {open && (
        <nav className="lg:hidden border-t border-line bg-paper" aria-label="Mobile">
          <Container className="py-3 flex flex-col">
            {[...NAV, acct].map((n) => <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-2.5 text-ink-2 border-b border-line/60 last:border-0">{n.label}</Link>)}
          </Container>
        </nav>
      )}
    </header>
  );
}

export function NewsletterForm({ source = "Footer form", dark = false }: { source?: string; dark?: boolean }) {
  const { subscribe } = useApp(); const [email, setEmail] = useState(""); const [ok, setOk] = useState(false); const [consent, setConsent] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); subscribe(email, source); setOk(true); setEmail(""); };
  if (ok) return <p className="text-sm">Thank you. Please check your inbox to confirm your subscription.</p>;
  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="flex gap-2">
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" aria-label="Email address" className="input flex-1" />
        <Button disabled={!consent || !email} className={dark ? "!bg-paper !text-moss-deep hover:!bg-moss-soft" : ""}>Subscribe</Button>
      </div>
      <label className="flex gap-2 text-[0.78rem] items-start opacity-80 cursor-pointer">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 accent-[#4a6054]" />
        <span>I would like to receive occasional emails from Essie. I can unsubscribe at any time. (Separate from any purchase or account.)</span>
      </label>
    </form>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-moss-deep text-paper">
      <Container className="py-16 grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div>
          <p className="font-serif text-2xl">Essie Rewane</p>
          <p className="mt-3 text-sm text-paper/70 max-w-xs">Practical, compassionate guidance for families living with autism.</p>
        </div>
        <div className="text-sm space-y-2">
          <p className="eyebrow !text-paper/50 mb-3">Explore</p>
          {NAV.slice(0, 5).map((n) => <Link key={n.href} href={n.href} className="block text-paper/80 hover:text-paper">{n.label}</Link>)}
        </div>
        <div className="text-sm space-y-2">
          <p className="eyebrow !text-paper/50 mb-3">Legal</p>
          <Link href="/privacy" className="block text-paper/80 hover:text-paper">Privacy</Link>
          <Link href="/terms" className="block text-paper/80 hover:text-paper">Terms</Link>
          <Link href="/shipping-returns" className="block text-paper/80 hover:text-paper">Shipping &amp; returns</Link>
        </div>
        <div className="text-paper [&_.input]:bg-paper/10 [&_.input]:border-paper/25 [&_.input]:text-paper [&_.input::placeholder]:text-paper/50">
          <p className="eyebrow !text-paper/50 mb-3">Newsletter</p>
          <NewsletterForm dark />
        </div>
      </Container>
      <div className="border-t border-paper/15"><Container className="py-5 text-xs text-paper/50 flex justify-between flex-wrap gap-2"><span>© {new Date().getFullYear()} Essie Rewane</span><span>Prototype — placeholder content</span></Container></div>
    </footer>
  );
}

/** Floating demo controls so a client can explore every role without a backend. */
export function ProtoBar() {
  const { s, login, logout, resetDemo, grantDemoAccess, hasWorkbook } = useApp();
  const router = useRouter(); const [open, setOpen] = useState(false); const [inbox, setInbox] = useState(false);
  const go = (role: "visitor" | "reader" | "admin") => {
    if (role === "visitor") { logout(); router.push("/"); }
    if (role === "reader") { login("demo.reader@example.com", "reader"); grantDemoAccess(); router.push("/my-workbook"); }
    if (role === "admin") { login("essie@essierewane.com", "admin"); router.push("/admin"); }
    setOpen(false);
  };
  return (
    <>
      <div className="fixed bottom-4 right-4 z-50 text-[0.8rem]">
        {open && (
          <div className="mb-2 w-72 bg-ink text-paper p-4 shadow-2xl rounded-[2px] space-y-3">
            <p className="eyebrow !text-paper/50">Prototype controls</p>
            <p className="text-paper/70 text-xs leading-snug">No live server. Data is saved in this browser only. View the site as:</p>
            <div className="grid grid-cols-3 gap-1.5">
              {(["visitor", "reader", "admin"] as const).map((r) => (
                <button key={r} onClick={() => go(r)} className={`py-2 capitalize border cursor-pointer ${s.session.role === r ? "bg-paper text-ink border-paper" : "border-paper/30 hover:bg-paper/10"}`}>{r}</button>
              ))}
            </div>
            <p className="text-paper/50 text-xs">Workbook access: {hasWorkbook ? "unlocked" : "locked"}</p>
            <button onClick={() => { setInbox(true); setOpen(false); }} className="w-full text-left py-1.5 border-t border-paper/15 hover:text-clay cursor-pointer">Mock email inbox ({s.emails.length})</button>
            <button onClick={() => { if (confirm("Reset all demo data?")) { resetDemo(); router.push("/"); } }} className="w-full text-left py-1.5 border-t border-paper/15 hover:text-clay cursor-pointer">Reset demo data</button>
          </div>
        )}
        <button onClick={() => setOpen(!open)} className="ml-auto flex items-center gap-2 bg-ink text-paper px-4 py-2.5 shadow-xl rounded-full cursor-pointer">
          <span className="w-1.5 h-1.5 rounded-full bg-clay" /> Prototype · {s.session.role}
        </button>
      </div>
      {inbox && (
        <div className="fixed inset-0 z-[60] bg-ink/50 flex justify-end" onClick={() => setInbox(false)}>
          <aside className="w-full max-w-md bg-paper h-full overflow-y-auto p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6"><h2 className="text-2xl">Mock email inbox</h2><button onClick={() => setInbox(false)} className="text-ink-3 cursor-pointer">Close</button></div>
            <p className="text-sm text-ink-3 mb-5">Emails the live system would send appear here (order, verification, workbook access…).</p>
            {s.emails.length === 0 && <p className="text-sm text-ink-3">Nothing sent yet. Try buying a book or registering.</p>}
            <div className="space-y-4">{s.emails.map((m) => (
              <div key={m.id} className="bg-card border border-line p-4"><p className="text-xs text-ink-3">To {m.to} · {new Date(m.at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</p><p className="font-medium mt-1">{m.subject}</p><p className="text-sm text-ink-2 whitespace-pre-line mt-2">{m.body}</p></div>
            ))}</div>
          </aside>
        </div>
      )}
    </>
  );
}

export function Toasts() {
  const { toasts } = useApp();
  return <div className="fixed bottom-16 left-1/2 -translate-x-1/2 z-[70] space-y-2" aria-live="polite">{toasts.map((t) => <div key={t.id} className="bg-ink text-paper text-sm px-5 py-3 shadow-xl rounded-[2px]">{t.text}</div>)}</div>;
}
