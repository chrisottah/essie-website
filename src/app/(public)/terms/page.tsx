import { Container, PageHeader } from "@/components/ui";
export const metadata = { title: "Terms and conditions" };
export default function Page() {
  return (
    <Container narrow>
      <PageHeader eyebrow="Legal" title="Terms and conditions">Draft structure only. The final text must be reviewed by a qualified UK data-protection / legal professional before launch.</PageHeader>
      <div className="prose-e pb-8">
<h2>Using this site</h2><p>Placeholder terms covering purchases, workbook access, acceptable use and intellectual property.</p><h2>The workbook</h2><p>The workbook is a personal reflection tool. It is not clinical advice, an assessment, or a substitute for professional support.</p>
      </div>
    </Container>
  );
}
