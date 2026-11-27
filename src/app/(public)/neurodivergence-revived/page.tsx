import { Container, PageHeader, Placeholder } from "@/components/ui";
export const metadata = { title: "Neurodivergence Revived" };
export default function ND() {
  return (
    <Container>
      <PageHeader eyebrow="Organisation" title="Neurodivergence Revived">An overview of the organisation, with a prominent link to its own website. It keeps its own identity and does not duplicate this site.</PageHeader>
      <div className="grid md:grid-cols-2 gap-12 pb-6">
        <Placeholder label="Neurodivergence Revived logo / imagery" className="aspect-[16/10]" />
        <div className="prose-e"><p>Mission, programmes and ways to get involved will be summarised here.</p><p>Visitors who want the full organisational experience continue to the dedicated website.</p>
          <a href="https://neurodivergencerevived.org/" target="_blank" rel="noopener noreferrer" className="inline-block border border-moss-deep/60 text-moss-deep px-6 py-3 text-sm rounded-[2px] hover:bg-moss-soft">Visit Neurodivergence Revived ↗</a></div>
      </div>
    </Container>
  );
}
