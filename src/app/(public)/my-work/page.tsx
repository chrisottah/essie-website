import { Container, PageHeader } from "@/components/ui";
export const metadata = { title: "My Work" };
const items = [
  { t: "Autism Self-Help Guide", y: "2026", d: "A fifteen-chapter practical guide with an accompanying private workbook." },
  { t: "Neurodivergence Revived", y: "Ongoing", d: "An organisation for community, advocacy and practical support." },
  { t: "Parent & carer workshops", y: "Ongoing", d: "Facilitated sessions on wellbeing, communication and advocacy." },
  { t: "Speaking engagements", y: "Ongoing", d: "Keynotes and panels for forums, schools and organisations." },
];
export default function Work() {
  return (
    <Container>
      <PageHeader eyebrow="My work" title="Projects, initiatives and impact.">Placeholder entries — managed from the admin area.</PageHeader>
      <div className="border-t border-ink">
        {items.map((i) => (
          <div key={i.t} className="grid sm:grid-cols-[8rem_1fr_2fr] gap-3 sm:gap-8 py-8 border-b border-line">
            <p className="text-sm text-ink-3">{i.y}</p><h3 className="text-2xl">{i.t}</h3><p className="text-ink-2">{i.d}</p>
          </div>
        ))}
      </div>
    </Container>
  );
}
