"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Button, Card, Container, PageHeader, TextInput, gbp } from "@/components/ui";
import { useApp } from "@/lib/store";
import type { Order } from "@/lib/types";
import { DELIVERY_PRICE } from "@/lib/content/site";

export default function Checkout() {
  const { s, checkout } = useApp();
  const [done, setDone] = useState<Order | null>(null); const [busy, setBusy] = useState(false);
  const [f, setF] = useState({ name: "", email: "", line1: "", city: "", postcode: "" });
  const lines = s.basket.map((b) => ({ ...b, v: s.variants.find((v) => v.id === b.variantId)! }));
  const physical = lines.some((l) => l.v.kind === "physical");
  const sub = lines.reduce((a, l) => a + l.qty * l.v.priceGBP, 0); const ship = physical ? DELIVERY_PRICE : 0;
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  const pc = /^[A-Za-z]{1,2}\d[A-Za-z\d]? ?\d[A-Za-z]{2}$/.test(f.postcode.trim());
  const submit = (e: FormEvent) => { e.preventDefault(); setBusy(true); setTimeout(() => { setDone(checkout({ name: f.name, email: f.email, address: `${f.line1}, ${f.city}, ${f.postcode.toUpperCase()}` })); setBusy(false); }, 900); };

  if (done) return (
    <Container narrow className="py-24 text-center">
      <p className="eyebrow mb-4">Order confirmed</p><h1 className="text-4xl">Thank you, {done.customer.split(" ")[0]}.</h1>
      <p className="mt-5 text-ink-2">Order {done.id} · {gbp(done.totalGBP)}. A confirmation and your workbook access instructions have been sent to {done.email}.</p>
      <p className="mt-2 text-sm text-ink-3">(Prototype: see the “Mock email inbox” in the controls, bottom right.)</p>
      <div className="mt-8 flex gap-3 justify-center"><Button href="/my-workbook">Open my workbook</Button><Button href="/books" variant="secondary">Continue browsing</Button></div>
    </Container>
  );
  if (!lines.length) return <Container narrow><PageHeader title="Checkout" /><p className="text-ink-2">Your basket is empty. <Link href="/books" className="text-moss underline">Browse books</Link></p></Container>;
  return (
    <Container>
      <PageHeader title="Checkout" />
      <form onSubmit={submit} className="grid lg:grid-cols-[1.4fr_1fr] gap-14">
        <div className="space-y-10">
          <section className="space-y-4"><h2 className="text-2xl">Contact</h2><TextInput label="Full name" required value={f.name} onChange={set("name")} /><TextInput label="Email" type="email" required value={f.email} onChange={set("email")} hint="Your confirmation and workbook access are sent here." /></section>
          {physical && <section className="space-y-4"><h2 className="text-2xl">UK delivery address</h2><TextInput label="Address" required value={f.line1} onChange={set("line1")} /><div className="grid grid-cols-2 gap-4"><TextInput label="Town / city" required value={f.city} onChange={set("city")} /><TextInput label="Postcode" required value={f.postcode} onChange={set("postcode")} placeholder="e.g. LS6 1AB" aria-invalid={f.postcode !== "" && !pc} />
            </div>{f.postcode && !pc && <p className="text-sm text-clay">Please enter a valid UK postcode.</p>}</section>}
          <section className="space-y-4"><h2 className="text-2xl">Payment</h2>
            <Card className="p-5 text-sm text-ink-2">Prototype: no payment is taken. In the live site, card payment is handled securely by the payment provider (e.g. Stripe), with a verified webhook confirming the order.</Card></section>
        </div>
        <aside><Card className="p-6 lg:sticky lg:top-28">
          <h2 className="text-2xl mb-4">Summary</h2>
          {lines.map((l) => <div key={l.variantId} className="flex justify-between text-sm py-2"><span>{l.qty} × {l.v.name}</span><span>{gbp(l.qty * l.v.priceGBP)}</span></div>)}
          <div className="flex justify-between text-sm py-2 border-t border-line mt-2"><span>UK delivery</span><span>{ship ? gbp(ship) : "—"}</span></div>
          <div className="flex justify-between font-medium text-lg py-3 border-t border-line"><span>Total</span><span>{gbp(sub + ship)}</span></div>
          <Button className="w-full mt-2" disabled={busy || (physical && !pc)}>{busy ? "Processing…" : `Pay ${gbp(sub + ship)}`}</Button>
          <p className="text-xs text-ink-3 mt-4">Prices include VAT treatment to be confirmed with Essie's accountant.</p>
        </Card></aside>
      </form>
    </Container>
  );
}
