"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useApp } from "@/lib/store";
import { Button } from "@/components/ui";

const NAV = [["/admin", "Overview"], ["/admin/orders", "Orders"], ["/admin/books", "Books & products"], ["/admin/access-codes", "Access codes"], ["/admin/readers", "Readers"], ["/admin/analytics", "Analytics"], ["/admin/pages", "Pages"], ["/admin/articles", "Articles"], ["/admin/newsletter", "Newsletter"], ["/admin/enquiries", "Enquiries"], ["/admin/settings", "Settings & audit"]];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { s, ready, logout } = useApp(); const path = usePathname();
  if (ready && s.session.role !== "admin") return (
    <div className="min-h-screen grid place-items-center text-center px-6"><div><h1 className="text-4xl">Administrators only</h1><p className="mt-3 text-ink-2">Admin access is role-based and separate from reader access.</p><div className="mt-6 flex gap-3 justify-center"><Button href="/login">Sign in</Button><Button href="/" variant="secondary">Website</Button></div></div></div>);
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[15rem_1fr]">
      <aside className="bg-moss-deep text-paper lg:min-h-screen lg:sticky lg:top-0 lg:self-start p-5 lg:p-6">
        <Link href="/" className="font-serif text-xl block">Essie Rewane</Link><p className="eyebrow !text-paper/50 mt-1 mb-6">Admin</p>
        <nav className="flex lg:flex-col gap-1 overflow-x-auto text-[0.85rem]" aria-label="Admin">{NAV.map(([h, l]) => <Link key={h} href={h} className={`px-3 py-2 whitespace-nowrap ${(h === "/admin" ? path === h : path.startsWith(h)) ? "bg-paper/15 text-paper" : "text-paper/70 hover:text-paper"}`}>{l}</Link>)}</nav>
        <button onClick={logout} className="hidden lg:block mt-8 text-sm text-paper/60 hover:text-paper cursor-pointer px-3">Sign out</button>
      </aside>
      <div className="p-6 sm:p-10 pb-32 min-w-0">{ready && children}</div>
    </div>
  );
}
