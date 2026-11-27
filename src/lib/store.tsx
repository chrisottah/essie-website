"use client";
/**
 * MOCK DATA LAYER
 * ----------------------------------------------------------------------------
 * Everything the prototype "persists" lives in browser localStorage. Components never
 * touch localStorage directly: they call the actions returned by useApp().
 * When the real backend exists, re-implement these actions as API calls
 * (Next.js route handlers / server actions + Prisma) and keep the signatures.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { AccessCode, ActivityValues, Article, AuditEntry, ChildProfile, Email, Enquiry, Entitlement, JournalEntry, Order, OrderStatus, Subscriber, Variant } from "./types";
import { DELIVERY_PRICE, initialArticles, initialAudit, initialCodes, initialEnquiries, initialOrders, initialSubscribers, initialVariants } from "./content/site";
import { allActivities } from "./content/workbook";

export type Role = "visitor" | "reader" | "admin";
export interface Session { role: Role; email?: string; name?: string }
interface Progress { completed: boolean; updatedAt?: string }

interface State {
  session: Session;
  variants: Variant[];
  basket: { variantId: string; qty: number }[];
  orders: Order[];
  codes: AccessCode[];
  entitlements: Entitlement[];
  child: ChildProfile | null;
  responses: Record<string, ActivityValues>;
  progress: Record<string, Progress>;
  journal: JournalEntry[];
  emails: Email[];
  enquiries: Enquiry[];
  articles: Article[];
  subscribers: Subscriber[];
  audit: AuditEntry[];
  homeHeadline: string;
}

const seed = (): State => ({
  session: { role: "visitor" },
  variants: initialVariants, basket: [], orders: initialOrders, codes: initialCodes,
  entitlements: [], child: null, responses: {}, progress: {}, journal: [], emails: [],
  enquiries: initialEnquiries, articles: initialArticles, subscribers: initialSubscribers, audit: initialAudit,
  homeHeadline: "Understanding, practical support and a quiet place to reflect.",
});

const KEY = "essie-prototype-v1";
const now = () => new Date().toISOString();
const uid = (p: string) => `${p}${Math.random().toString(36).slice(2, 8)}`;

export type Toast = { id: number; text: string };

interface Ctx {
  s: State; ready: boolean; toasts: Toast[]; toast: (t: string) => void;
  hasWorkbook: boolean;
  // auth
  login: (email: string, role?: Role) => void; logout: () => void; register: (name: string, email: string) => void;
  // commerce
  addToBasket: (variantId: string) => void; setQty: (variantId: string, qty: number) => void;
  checkout: (d: { name: string; email: string; address: string }) => Order;
  setOrderStatus: (id: string, status: OrderStatus, extra?: Partial<Order>) => void;
  setVariant: (id: string, patch: Partial<Variant>) => void;
  // codes
  redeemCode: (code: string) => { ok: boolean; message: string };
  generateCodes: (n: number, batch: string) => void; revokeCode: (id: string) => void;
  // workbook
  setResponse: (activityId: string, values: ActivityValues) => void;
  setCompleted: (activityId: string, completed: boolean) => void;
  saveChild: (c: ChildProfile | null) => void;
  saveJournal: (e: JournalEntry) => void; deleteJournal: (id: string) => void;
  exportData: () => string; deleteAccount: () => void;
  // site
  subscribe: (email: string, source: string) => void; unsubscribe: (id: string) => void;
  sendEnquiry: (e: Omit<Enquiry, "id" | "at" | "status">) => void; setEnquiryStatus: (id: string, st: Enquiry["status"]) => void;
  saveArticle: (a: Article) => void; deleteArticle: (id: string) => void;
  setHomeHeadline: (h: string) => void;
  grantDemoAccess: () => void; resetDemo: () => void;
}

const AppCtx = createContext<Ctx | null>(null);
export const useApp = () => { const c = useContext(AppCtx); if (!c) throw new Error("AppProvider missing"); return c; };

export function AppProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<State>(seed);
  const [ready, setReady] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const loaded = useRef(false);

  useEffect(() => {
    try { const raw = localStorage.getItem(KEY); if (raw) setS({ ...seed(), ...JSON.parse(raw) }); } catch {}
    loaded.current = true; setReady(true);
  }, []);
  useEffect(() => {
    if (!loaded.current) return;
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
  }, [s]);

  const toast = useCallback((text: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, text }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3600);
  }, []);

  const upd = useCallback((f: (st: State) => State) => setS(f), []);
  const mail = (st: State, to: string, subject: string, body: string): State => ({ ...st, emails: [{ id: uid("m"), at: now(), to, subject, body }, ...st.emails] });
  const log = (st: State, action: string): State => ({ ...st, audit: [{ id: uid("l"), at: new Date().toLocaleString("en-GB"), actor: st.session.email ?? "admin", action }, ...st.audit] });

  const hasWorkbook = s.entitlements.some((e) => e.workbook && !("revoked" in e));

  const api: Ctx = useMemo(() => ({
    s, ready, toasts, toast, hasWorkbook,
    login: (email, role) => upd((st) => ({ ...st, session: { role: role ?? (/admin/i.test(email) ? "admin" : "reader"), email, name: st.session.name ?? email.split("@")[0] } })),
    logout: () => upd((st) => ({ ...st, session: { role: "visitor" } })),
    register: (name, email) => upd((st) => mail({ ...st, session: { role: "reader", email, name } }, email, "Verify your email address", `Hello ${name},\n\nPlease confirm your email address to finish creating your account.\n\n[Verify email]`)),

    addToBasket: (variantId) => { upd((st) => { const ex = st.basket.find((b) => b.variantId === variantId); return { ...st, basket: ex ? st.basket.map((b) => b.variantId === variantId ? { ...b, qty: b.qty + 1 } : b) : [...st.basket, { variantId, qty: 1 }] }; }); toast("Added to basket"); },
    setQty: (variantId, qty) => upd((st) => ({ ...st, basket: qty <= 0 ? st.basket.filter((b) => b.variantId !== variantId) : st.basket.map((b) => b.variantId === variantId ? { ...b, qty } : b) })),
    checkout: (d) => {
      const st = sRef.current;
      const items = st.basket.map((b) => { const v = st.variants.find((x) => x.id === b.variantId)!; return { variantId: v.id, name: v.name, qty: b.qty, priceGBP: v.priceGBP }; });
      const physical = items.some((i) => st.variants.find((v) => v.id === i.variantId)?.kind === "physical");
      const sub = items.reduce((a, i) => a + i.qty * i.priceGBP, 0);
      const shipping = physical ? DELIVERY_PRICE : 0;
      const order: Order = { id: `ORD-${1043 + st.orders.length - 5}`, createdAt: now().slice(0, 10), customer: d.name, email: d.email, address: physical ? d.address : undefined,
        items, shippingGBP: shipping, totalGBP: +(sub + shipping).toFixed(2), status: "Paid", paymentRef: uid("pay_mock_") };
      const ent: Entitlement = { id: uid("ent"), source: "order", ref: order.id, grantedAt: now(), workbook: true, digitalBook: items.some((i) => st.variants.find((v) => v.id === i.variantId)?.kind === "digital") };
      upd((x) => {
        let n: State = { ...x, orders: [order, ...x.orders], basket: [], entitlements: [...x.entitlements, ent], session: x.session.role === "visitor" ? { role: "reader", email: d.email, name: d.name.split(" ")[0] } : x.session };
        n = mail(n, d.email, `Order confirmation ${order.id}`, `Thank you ${d.name.split(" ")[0]}.\n\nOrder ${order.id} — £${order.totalGBP.toFixed(2)}\n${items.map((i) => `${i.qty} × ${i.name}`).join("\n")}`);
        n = mail(n, d.email, "Your private workbook is ready", "Your purchase includes the private reader workbook.\n\nSign in at /login to begin. Only you can see what you write.");
        return n;
      });
      return order;
    },
    setOrderStatus: (id, status, extra) => upd((st) => log({ ...st, orders: st.orders.map((o) => o.id === id ? { ...o, status, ...extra } : o) }, `Marked ${id} as ${status}`)),
    setVariant: (id, patch) => upd((st) => log({ ...st, variants: st.variants.map((v) => v.id === id ? { ...v, ...patch } : v) }, `Updated product variant ${id}`)),

    redeemCode: (raw) => {
      const code = raw.trim().toUpperCase();
      const st = sRef.current; const c = st.codes.find((x) => x.code === code);
      if (!c) return { ok: false, message: "That code was not recognised. Please check it and try again." };
      if (c.status === "Redeemed") return { ok: false, message: "This code has already been used." };
      if (c.status === "Expired") return { ok: false, message: "This code has expired. Please contact us for help." };
      if (c.status === "Revoked") return { ok: false, message: "This code is no longer valid." };
      upd((x) => mail({ ...x, codes: x.codes.map((k) => k.id === c.id ? { ...k, status: "Redeemed", redeemedAt: now().slice(0, 10) } : k), entitlements: [...x.entitlements, { id: uid("ent"), source: "code", ref: c.code, grantedAt: now(), workbook: true }] },
        x.session.email ?? "reader@example.com", "Workbook access confirmed", "Your access code has been redeemed. Your private workbook is ready."));
      return { ok: true, message: "Code accepted. Your workbook is now unlocked." };
    },
    generateCodes: (n, batch) => upd((st) => log({ ...st, codes: [...Array.from({ length: n }, () => ({ id: uid("ac"), code: `ESSIE-${rnd(4)}-${rnd(4)}-${rnd(4)}`, product: "Paperback workbook access", status: "Unused" as const, batch, createdAt: now().slice(0, 10) })), ...st.codes] }, `Generated ${n} access codes (${batch})`)),
    revokeCode: (id) => upd((st) => log({ ...st, codes: st.codes.map((c) => c.id === id && c.status === "Unused" ? { ...c, status: "Revoked" } : c) }, `Revoked code ${id}`)),

    setResponse: (aid, values) => upd((st) => ({ ...st, responses: { ...st.responses, [aid]: values }, progress: { ...st.progress, [aid]: { completed: st.progress[aid]?.completed ?? false, updatedAt: now() } } })),
    setCompleted: (aid, completed) => upd((st) => ({ ...st, progress: { ...st.progress, [aid]: { completed, updatedAt: now() } } })),
    saveChild: (c) => upd((st) => ({ ...st, child: c })),
    saveJournal: (e) => upd((st) => ({ ...st, journal: st.journal.some((j) => j.id === e.id) ? st.journal.map((j) => j.id === e.id ? e : j) : [e, ...st.journal] })),
    deleteJournal: (id) => upd((st) => ({ ...st, journal: st.journal.filter((j) => j.id !== id) })),
    exportData: () => JSON.stringify({ exportedAt: now(), child: sRef.current.child, responses: sRef.current.responses, progress: sRef.current.progress, journal: sRef.current.journal }, null, 2),
    deleteAccount: () => upd((st) => ({ ...st, session: { role: "visitor" }, child: null, responses: {}, progress: {}, journal: [], entitlements: [] })),

    subscribe: (email, source) => { upd((st) => mail({ ...st, subscribers: [{ id: uid("s"), email, consentAt: now().slice(0, 10), source, status: "Subscribed" }, ...st.subscribers] }, email, "Confirm your subscription", "Please confirm you would like to receive Essie's newsletter. You can unsubscribe at any time.")); toast("Thank you — please check your inbox to confirm."); },
    unsubscribe: (id) => upd((st) => ({ ...st, subscribers: st.subscribers.map((x) => x.id === id ? { ...x, status: "Unsubscribed" } : x) })),
    sendEnquiry: (e) => { upd((st) => ({ ...st, enquiries: [{ ...e, id: uid("e"), at: now().slice(0, 10), status: "New" }, ...st.enquiries] })); toast("Message sent. Essie's team will be in touch."); },
    setEnquiryStatus: (id, status) => upd((st) => ({ ...st, enquiries: st.enquiries.map((e) => e.id === id ? { ...e, status } : e) })),
    saveArticle: (a) => upd((st) => log({ ...st, articles: st.articles.some((x) => x.id === a.id) ? st.articles.map((x) => x.id === a.id ? a : x) : [a, ...st.articles] }, `Saved article “${a.title}” (${a.status})`)),
    deleteArticle: (id) => upd((st) => ({ ...st, articles: st.articles.filter((a) => a.id !== id) })),
    setHomeHeadline: (h) => upd((st) => log({ ...st, homeHeadline: h }, "Edited homepage headline")),
    grantDemoAccess: () => upd((st) => st.entitlements.length ? st : { ...st, entitlements: [{ id: uid("ent"), source: "order", ref: "DEMO", grantedAt: now(), workbook: true, digitalBook: true }] }),
    resetDemo: () => { try { localStorage.removeItem(KEY); } catch {} setS(seed()); },
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [s, ready, toasts, toast, hasWorkbook, upd]);

  const sRef = useRef(s); sRef.current = s;
  return <AppCtx.Provider value={api}>{children}</AppCtx.Provider>;
}

const rnd = (n: number) => Array.from({ length: n }, () => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 31)]).join("");

// ---- derived helpers -------------------------------------------------------
export type ActStatus = "Not started" | "In progress" | "Completed";
export function hasContent(v: ActivityValues | undefined) {
  if (!v) return false;
  return Object.values(v).some((x) => (Array.isArray(x) ? x.length > 0 : typeof x === "object" && x !== null ? Object.keys(x).length > 0 : typeof x === "number" ? true : !!(x as string)?.trim?.()));
}
export function activityStatus(s: State, id: string): ActStatus {
  if (s.progress[id]?.completed) return "Completed";
  return hasContent(s.responses[id]) ? "In progress" : "Not started";
}
export function chapterProgress(s: State, activityIds: string[]) {
  const done = activityIds.filter((id) => s.progress[id]?.completed).length;
  const started = activityIds.filter((id) => activityStatus(s, id) !== "Not started").length;
  return { done, started, total: activityIds.length };
}
export const totalActivities = allActivities.length;
