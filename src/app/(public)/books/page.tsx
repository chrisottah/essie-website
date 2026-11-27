"use client";
import Link from "next/link";
import { BookCover, Button, Container, PageHeader, gbp } from "@/components/ui";
import { useApp } from "@/lib/store";
export default function Books() {
  const { s } = useApp();
  const from = Math.min(...s.variants.map((v) => v.priceGBP));
  return (
    <Container>
      <PageHeader eyebrow="Books" title="Publications" />
      <div className="border-t border-ink py-12 grid sm:grid-cols-[auto_1fr] gap-10 items-center">
        <Link href="/books/autism-self-help-guide"><BookCover size="md" /></Link>
        <div>
          <h2 className="text-3xl"><Link href="/books/autism-self-help-guide">Autism Self-Help Guide</Link></h2>
          <p className="text-ink-2 mt-3 max-w-xl">A practical, compassionate companion for parents and carers, with a private interactive workbook.</p>
          <p className="mt-4 text-sm text-ink-3">From {gbp(from)} · Paperback &amp; digital</p>
          <div className="mt-6"><Button href="/books/autism-self-help-guide">View &amp; buy</Button></div>
        </div>
      </div>
      <p className="py-8 text-sm text-ink-3 border-t border-line">Future titles will appear here.</p>
    </Container>
  );
}
