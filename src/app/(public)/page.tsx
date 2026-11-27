"use client";
import Link from "next/link";
import { BookCover, Button, Container, Placeholder } from "@/components/ui";
import { NewsletterForm } from "@/components/chrome";
import { useApp } from "@/lib/store";

export default function Home() {
  const { s } = useApp();
  const posts = s.articles.filter((a) => a.status === "Published").slice(0, 3);
  return (
    <>
      <section>
        <Container className="grid lg:grid-cols-[1.15fr_1fr] gap-12 items-center py-16 sm:py-24">
          <div>
            <p className="eyebrow mb-6">Author · Advocate · Parent support</p>
            <h1 className="text-[2.6rem] sm:text-6xl leading-[1.05] font-light">{s.homeHeadline}</h1>
            <p className="mt-7 text-lg text-ink-2 max-w-xl">Essie Rewane supports families with clear, compassionate, practical guidance — and a private workbook for the work that happens at home.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/books/autism-self-help-guide">Explore the book</Button>
              <Button href="/about" variant="secondary">About Essie</Button>
            </div>
          </div>
          <Placeholder label="Portrait of Essie — photography to follow" className="aspect-[4/5] w-full max-w-md lg:ml-auto" />
        </Container>
      </section>

      <section className="bg-paper-2 border-y border-line">
        <Container className="py-20 grid md:grid-cols-[auto_1fr] gap-14 items-center">
          <div className="mx-auto"><BookCover size="lg" /></div>
          <div>
            <p className="eyebrow mb-4">Featured book</p>
            <h2 className="text-4xl sm:text-5xl">Autism Self-Help Guide</h2>
            <p className="mt-5 text-lg text-ink-2 max-w-xl">Fifteen chapters of clear explanation and gentle, practical activities — from understanding your child's profile to planning for life beyond childhood.</p>
            <ul className="mt-6 space-y-2 text-ink-2">
              {["Available as a paperback or digital edition", "Includes a private, interactive workbook", "Only you can read what you write — not even Essie"].map((t) => (
                <li key={t} className="flex gap-3"><span className="mt-2.5 w-4 h-px bg-clay shrink-0" />{t}</li>
              ))}
            </ul>
            <div className="mt-8 flex gap-3 flex-wrap"><Button href="/books/autism-self-help-guide">View the book</Button><Button href="/my-workbook" variant="secondary">Preview the workbook</Button></div>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-24">
          <p className="eyebrow mb-4">Work</p>
          <h2 className="text-3xl sm:text-4xl max-w-2xl">Three ways Essie supports families</h2>
          <div className="mt-12 grid md:grid-cols-3 gap-px bg-line border border-line">
            {[
              { t: "Writing & resources", d: "Books, guides and articles written from lived experience and professional insight.", h: "/resources" },
              { t: "Speaking & workshops", d: "Talks and workshops for parent forums, schools and organisations.", h: "/speaking" },
              { t: "Neurodivergence Revived", d: "Essie's organisation — community, advocacy and practical projects.", h: "/neurodivergence-revived" },
            ].map((x) => (
              <Link key={x.t} href={x.h} className="bg-paper p-8 hover:bg-card transition-colors group">
                <h3 className="text-2xl">{x.t}</h3><p className="mt-3 text-ink-2 text-[0.95rem]">{x.d}</p>
                <p className="mt-6 text-sm text-moss group-hover:translate-x-1 transition-transform">Learn more →</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line">
        <Container className="py-20">
          <div className="flex justify-between items-end mb-10"><div><p className="eyebrow mb-3">Resources</p><h2 className="text-3xl">Recent writing</h2></div><Link href="/resources" className="text-sm text-moss">All resources →</Link></div>
          <div className="grid md:grid-cols-3 gap-8">
            {posts.map((a) => (
              <article key={a.id} className="border-t border-ink pt-5">
                <p className="text-xs text-ink-3 uppercase tracking-wider">{a.category}</p>
                <h3 className="text-2xl mt-2">{a.title}</h3><p className="mt-3 text-ink-2 text-[0.95rem]">{a.excerpt}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-moss-deep text-paper">
        <Container narrow className="py-20 text-center [&_button]:!bg-paper [&_button]:!text-moss-deep [&_.input]:bg-paper/10 [&_.input]:border-paper/25 [&_.input]:text-paper [&_.input::placeholder]:text-paper/50">
          <h2 className="text-3xl !text-paper">Occasional notes from Essie</h2>
          <p className="mt-3 text-paper/70 mb-8">New resources, events and book news. No spam, unsubscribe any time.</p>
          <div className="text-left"><NewsletterForm source="Home page" dark /></div>
        </Container>
      </section>
    </>
  );
}
