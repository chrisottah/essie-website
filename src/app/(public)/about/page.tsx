import { Container, PageHeader, Placeholder } from "@/components/ui";
export const metadata = { title: "About Essie" };
export default function About() {
  return (
    <Container>
      <PageHeader eyebrow="About" title="A parent's understanding, a professional's care.">Placeholder biography — Essie's story, experience and approach will appear here once approved.</PageHeader>
      <div className="grid md:grid-cols-[1fr_1.4fr] gap-14 pb-10">
        <Placeholder label="Portrait — photography to follow" className="aspect-[4/5]" />
        <div className="prose-e">
          <h2 className="!mt-0">My story</h2>
          <p>This page will tell Essie's story in her own words: what led her to this work, what she has learned from the families she supports, and why she wrote the Autism Self-Help Guide.</p>
          <p>It is designed for slow, unhurried reading — generous spacing, a calm palette and plenty of room for a personal voice.</p>
          <h2>Experience &amp; approach</h2>
          <p>Qualifications, roles and professional background will be summarised here, followed by a short statement of values: respect for the child's own voice, care for parents and carers, and practical steps over jargon.</p>
          <blockquote className="border-l-2 border-clay pl-6 my-10 font-serif text-2xl text-ink italic max-w-xl">“You are doing harder work than most people will ever understand.”</blockquote>
        </div>
      </div>
    </Container>
  );
}
