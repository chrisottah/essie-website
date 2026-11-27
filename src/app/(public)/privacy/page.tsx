import { Container, PageHeader } from "@/components/ui";
export const metadata = { title: "Privacy policy" };
export default function Page() {
  return (
    <Container narrow>
      <PageHeader eyebrow="Legal" title="Privacy policy">Draft structure only. The final text must be reviewed by a qualified UK data-protection / legal professional before launch.</PageHeader>
      <div className="prose-e pb-8">
<h2>What we collect</h2><p>Account details, order information and — only if you choose to use the workbook — the responses you write. Child information is minimised: a preferred name or pseudonym is enough.</p><h2>Your workbook is private</h2><p>Workbook responses are visible only to you. Administrators cannot read, search or download them.</p><h2>Lawful basis &amp; special-category data</h2><p>Placeholder: lawful bases for each purpose and the Article 9 condition for health-related information to be documented.</p><h2>Your rights</h2><p>Access, correction, export and deletion — available from your account settings.</p>
      </div>
    </Container>
  );
}
