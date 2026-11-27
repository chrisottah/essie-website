"use client";
import { useState, type FormEvent } from "react";
import { Button, Container, TextInput } from "@/components/ui";
export default function Forgot() {
  const [sent, setSent] = useState(false);
  return (
    <Container narrow className="py-20 max-w-md">
      <h1 className="text-4xl mb-2">Reset your password</h1>
      {sent ? <p className="mt-6 text-ink-2">If an account exists for that address, a reset link is on its way.</p> : (
        <form onSubmit={(e: FormEvent) => { e.preventDefault(); setSent(true); }} className="space-y-5 mt-8"><TextInput label="Email" type="email" required /><Button className="w-full">Send reset link</Button></form>)}
    </Container>
  );
}
