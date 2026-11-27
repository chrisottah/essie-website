"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button, Container, TextInput } from "@/components/ui";
import { useApp } from "@/lib/store";
export default function Register() {
  const { register } = useApp(); const router = useRouter(); const [f, setF] = useState({ name: "", email: "", pw: "" });
  const submit = (e: FormEvent) => { e.preventDefault(); register(f.name, f.email); router.push("/my-workbook"); };
  return (
    <Container narrow className="py-20 max-w-md">
      <h1 className="text-4xl mb-2">Create your account</h1><p className="text-ink-2 mb-8">For readers of the Autism Self-Help Guide.</p>
      <form onSubmit={submit} className="space-y-5">
        <TextInput label="Your name" required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <TextInput label="Email" type="email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
        <TextInput label="Password" type="password" minLength={8} required hint="At least 8 characters" value={f.pw} onChange={(e) => setF({ ...f, pw: e.target.value })} />
        <p className="text-xs text-ink-3">Creating an account does not subscribe you to marketing emails.</p>
        <Button className="w-full">Create account</Button>
      </form>
      <p className="mt-6 text-sm text-ink-2">Already registered? <Link href="/login" className="text-moss">Sign in</Link></p>
    </Container>
  );
}
