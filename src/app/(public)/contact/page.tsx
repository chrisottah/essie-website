"use client";
import { useState, type FormEvent } from "react";
import { Button, Container, PageHeader, TextInput, Label } from "@/components/ui";
import { useApp } from "@/lib/store";
export default function Contact() {
  const { sendEnquiry } = useApp(); const [f, setF] = useState({ name: "", email: "", topic: "General", message: "" });
  const submit = (e: FormEvent) => { e.preventDefault(); sendEnquiry(f); setF({ name: "", email: "", topic: "General", message: "" }); };
  return (
    <Container narrow>
      <PageHeader eyebrow="Contact" title="Get in touch">Questions about the book, the workbook, speaking or press.</PageHeader>
      <form onSubmit={submit} className="space-y-5">
        <TextInput label="Name" required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <TextInput label="Email" type="email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
        <div><Label htmlFor="t">Topic</Label><select id="t" className="input" value={f.topic} onChange={(e) => setF({ ...f, topic: e.target.value })}>{["General", "Book", "Workbook access", "Speaking", "Press"].map((o) => <option key={o}>{o}</option>)}</select></div>
        <div><Label htmlFor="m">Message</Label><textarea id="m" required className="input" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} /></div>
        <p className="text-xs text-ink-3">Please do not include details about your child in this form.</p>
        <Button>Send message</Button>
      </form>
    </Container>
  );
}
