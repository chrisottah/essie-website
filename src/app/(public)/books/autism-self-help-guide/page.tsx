"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BookCover, Button, Container, Placeholder, gbp } from "@/components/ui";
import { NewsletterForm } from "@/components/chrome";
import { useApp } from "@/lib/store";
import { chapters } from "@/lib/content/workbook";

const FAQ = [
  ["Is the workbook private?", "Yes. Only you can see what you write. Essie and her team cannot open, search or download your responses."],
  ["I bought the paperback elsewhere. Can I use the workbook?", "Yes — create an account and redeem the access code supplied with your copy."],
  ["Do I have to complete every activity?", "No. The workbook is designed to be revisited as your child's circumstances change. Complete only what helps."],
  ["Is it suitable for a child to use?", "The workbook is written for adults — parents and carers — to use on behalf of a child."],
];

export default function BookPage() {
  const { s, addToBasket } = useApp(); const router = useRouter();
  const [sel, setSel] = useState("v-physical"); const [faq, setFaq] = useState<number | null>(0);
  const v = s.variants.find((x) => x.id === sel)!;
  return (
    <>
      <Container className="py-14 sm:py-20 grid lg:grid-cols-[auto_1fr] gap-14 items-start">
        <div className="mx-auto lg:sticky lg:top-28"><BookCover size="lg" /></div>
        <div>
          <p className="eyebrow mb-4">Essie Rewane</p>
          <h1 className="text-5xl sm:text-6xl">Autism Self-Help Guide</h1>
          <p className="mt-4 font-serif italic text-2xl text-ink-2">A practical, compassionate companion for parents and carers</p>
          <p className="mt-7 text-lg text-ink-2 max-w-xl">Fifteen chapters of clear explanation and gentle, practical activities — from understanding your child's profile to planning for life beyond childhood.</p>

          <fieldset className="mt-10 max-w-xl">
            <legend className="eyebrow mb-3">Choose an edition</legend>
            <div className="space-y-2">
              {s.variants.map((x) => (
                <label key={x.id} className={`flex items-start gap-4 p-4 border cursor-pointer ${sel === x.id ? "border-moss-deep bg-card" : "border-line hover:border-ink-3"}`}>
                  <input type="radio" name="variant" checked={sel === x.id} onChange={() => setSel(x.id)} className="mt-1.5 accent-[#2f4137]" />
                  <span className="flex-1"><span className="flex justify-between"><span className="font-medium">{x.name}</span><span className="font-serif text-xl">{gbp(x.priceGBP)}</span></span>
                    <span className="block text-sm text-ink-2 mt-1">{x.description}</span>
                    {x.kind === "digital" && <span className="block text-xs text-ink-3 mt-1">{x.deliveryMode === "pdf" ? "Delivered as a protected PDF download." : "Read securely online in your account."}</span>}
                    {x.kind === "physical" && <span className="block text-xs text-ink-3 mt-1">UK delivery £3.50 · dispatched by Essie's team</span>}
                  </span>
                </label>
              ))}
            </div>
            <div className="mt-6 flex gap-3 flex-wrap">
              <Button onClick={() => { addToBasket(sel); router.push("/basket"); }}>Buy {v.name.toLowerCase()} · {gbp(v.priceGBP)}</Button>
              <Button variant="secondary" onClick={() => addToBasket(sel)}>Add to basket</Button>
            </div>
          </fieldset>
        </div>
      </Container>

      <section className="bg-paper-2 border-y border-line">
        <Container className="py-20 grid md:grid-cols-3 gap-10">
          {[["Understand", "Clear explanations of autism, diagnosis, communication, behaviour and education — in plain language."],
            ["Reflect", "Activities for you, not a test. Write, tick, rate and return to them as your family's needs change."],
            ["Plan", "Practical next steps for home, school, relationships and the future — captured in one private place."]].map(([t, d]) => (
            <div key={t}><div className="w-8 h-px bg-clay mb-5" /><h3 className="text-2xl">{t}</h3><p className="mt-3 text-ink-2">{d}</p></div>
          ))}
        </Container>
      </section>

      <Container className="py-24 grid lg:grid-cols-2 gap-16">
        <div>
          <p className="eyebrow mb-4">Inside the book</p><h2 className="text-3xl mb-8">Fifteen chapters</h2>
          <ol className="border-t border-line">
            {chapters.map((c) => <li key={c.number} className="flex gap-5 py-3 border-b border-line"><span className="font-serif text-ink-3 w-7">{String(c.number).padStart(2, "0")}</span><span>{c.title}</span></li>)}
          </ol>
        </div>
        <div>
          <p className="eyebrow mb-4">The private workbook</p><h2 className="text-3xl">Yours alone</h2>
          <div className="prose-e mt-6">
            <p>Every purchase includes access to an interactive workbook that mirrors the book's activities. It saves automatically, lets you return to earlier answers, and keeps a private journal.</p>
            <p>Your responses are visible only to you. Administrators see anonymised totals — never individual answers.</p>
          </div>
          <Button href="/my-workbook" variant="secondary">Preview the workbook</Button>
          <Placeholder label="Sample pages — to be supplied once approved" className="aspect-[16/10] mt-10" />
        </div>
      </Container>

      <Container narrow className="pb-10">
        <h2 className="text-3xl mb-8">Questions</h2>
        <div className="border-t border-line">
          {FAQ.map(([q, a], i) => (
            <div key={q} className="border-b border-line">
              <button className="w-full flex justify-between py-5 text-left cursor-pointer" onClick={() => setFaq(faq === i ? null : i)} aria-expanded={faq === i}><span className="font-medium">{q}</span><span className="text-moss">{faq === i ? "–" : "+"}</span></button>
              {faq === i && <p className="pb-6 text-ink-2 max-w-xl">{a}</p>}
            </div>
          ))}
        </div>
      </Container>
      <Container narrow className="mt-16"><div className="border border-line p-8 bg-card"><h3 className="text-2xl mb-2">Be the first to hear about new books</h3><div className="mt-5"><NewsletterForm source="Book page" /></div></div></Container>
    </>
  );
}
