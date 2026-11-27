"use client";
import { useState, type FormEvent } from "react";
import { Button, Container, PageHeader, TextInput, Label } from "@/components/ui";
import { useApp } from "@/lib/store";
export default function Speaking() {
  const { sendEnquiry } = useApp(); const [f, setF] = useState({ name: "", email: "", message: "" });
  const submit = (e: FormEvent) => { e.preventDefault(); sendEnquiry({ ...f, topic: "Speaking" }); setF({ name: "", email: "", message: "" }); };
  return (
    <Container>
      <PageHeader eyebrow="Speaking" title="Talks, workshops and panels">Essie speaks to parent forums, schools and organisations about autism, wellbeing and advocacy.</PageHeader>
      <div className="grid md:grid-cols-2 gap-14 pb-6">
        <div className="space-y-8">
          {[["Keynote talks", "Lived experience and practical insight, 30–60 minutes."], ["Parent & carer workshops", "Interactive sessions based on the Autism Self-Help Guide."], ["School & organisation training", "Helping teams understand and support autistic children."]].map(([t, d]) => (
            <div key={t} className="border-t border-ink pt-4"><h3 className="text-2xl">{t}</h3><p className="text-ink-2 mt-2">{d}</p></div>))}
        </div>
        <form onSubmit={submit} className="space-y-4 bg-card border border-line p-7">
          <h2 className="text-2xl">Enquire</h2>
          <TextInput label="Name" required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          <TextInput label="Email" type="email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
          <div><Label htmlFor="sm">Event details</Label><textarea id="sm" required className="input" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} /></div>
          <Button>Send enquiry</Button>
        </form>
      </div>
    </Container>
  );
}
