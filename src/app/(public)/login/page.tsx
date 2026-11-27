"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button, Container, TextInput } from "@/components/ui";
import { useApp } from "@/lib/store";
export default function Login() {
  const { login, grantDemoAccess } = useApp(); const router = useRouter(); const [email, setEmail] = useState(""); const [pw, setPw] = useState("");
  const submit = (e: FormEvent) => { e.preventDefault(); const admin = /admin/i.test(email); login(email, admin ? "admin" : "reader"); router.push(admin ? "/admin" : "/my-workbook"); };
  return (
    <Container narrow className="py-20 max-w-md">
      <h1 className="text-4xl mb-2">Sign in</h1><p className="text-ink-2 mb-8">Access your private workbook.</p>
      <form onSubmit={submit} className="space-y-5">
        <TextInput label="Email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <TextInput label="Password" type="password" required value={pw} onChange={(e) => setPw(e.target.value)} />
        <Button className="w-full">Sign in</Button>
      </form>
      <div className="mt-6 flex justify-between text-sm"><Link href="/forgot-password" className="text-moss">Forgot password?</Link><Link href="/register" className="text-moss">Create account</Link></div>
      <div className="mt-10 p-4 bg-moss-soft text-sm text-moss-deep"><p className="font-medium mb-1">Prototype hint</p><p>Any email and password works. Include “admin” in the email to enter the admin area. Use the controls (bottom right) to jump straight in.</p>
        <button className="underline mt-2 cursor-pointer" onClick={() => { login("demo.reader@example.com", "reader"); grantDemoAccess(); router.push("/my-workbook"); }}>Sign in as demo reader with workbook access</button></div>
    </Container>
  );
}
