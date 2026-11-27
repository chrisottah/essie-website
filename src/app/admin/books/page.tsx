"use client";
import { gbp } from "@/components/ui";
import { useApp } from "@/lib/store";
import { Badge } from "@/components/ui";
import { AH, Table } from "../_ui";
export default function Books() {
  const { s, setVariant, toast } = useApp();
  return (
    <div><AH title="Books & products" sub="One book, configurable variants. Each variant has its own price, availability, delivery method and entitlement rule." />
      <h2 className="text-2xl mb-4">Autism Self-Help Guide</h2>
      <Table head={["Variant", "Type", "Price (GBP)", "Availability", "Delivery", "Grants workbook"]}>{s.variants.map((v) => (
        <tr key={v.id}><td className="font-medium">{v.name}</td><td className="capitalize">{v.kind}</td>
          <td><input type="number" step="0.01" className="input !w-24" value={v.priceGBP} onChange={(e) => setVariant(v.id, { priceGBP: +e.target.value })} /></td>
          <td>{v.kind === "physical" ? <label className="flex gap-2 items-center"><input type="checkbox" className="accent-[#2f4137]" checked={!!v.inStock} onChange={(e) => setVariant(v.id, { inStock: e.target.checked })} />In stock</label> : <Badge tone="good">Always</Badge>}</td>
          <td>{v.kind === "digital" ? <select className="input !w-44" value={v.deliveryMode} onChange={(e) => { setVariant(v.id, { deliveryMode: e.target.value as any }); toast("Delivery mode updated — book page reflects it"); }}><option value="online-reader">Secure online reader</option><option value="pdf">Protected PDF download</option></select> : "Posted by Essie's team"}</td>
          <td><label className="flex gap-2 items-center"><input type="checkbox" className="accent-[#2f4137]" checked={v.grantsWorkbook} onChange={(e) => setVariant(v.id, { grantsWorkbook: e.target.checked })} />Yes</label></td></tr>))}</Table>
      <p className="text-sm text-ink-3 mt-4 max-w-2xl">The digital delivery decision is still open; this setting lets Essie choose without changing checkout or the database.</p>
    </div>
  );
}
