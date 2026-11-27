"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button, Container, TextInput } from "@/components/ui";
import { useApp } from "@/lib/store";
export default function Redeem() {
  const { s, redeemCode } = useApp(); const [code, setCode] = useState(""); const [res, setRes] = useState<{ ok: boolean; message: string } | null>(null);
  const submit = (e: FormEvent) => { e.preventDefault(); setRes(redeemCode(code)); };
  return (
    <Container narrow className="py-20 max-w-md">
      <h1 className="text-4xl mb-2">Redeem an access code</h1>
      <p className="text-ink-2 mb-8">Bought the paperback elsewhere? Enter the code supplied with your copy to unlock the private workbook.</p>
      {s.session.role === "visitor" ? (
        <div className="border border-line p-6 bg-card"><p className="text-ink-2 mb-4">Please sign in or create an account first. A code can only be redeemed by a signed-in account.</p><div className="flex gap-3"><Button href="/login">Sign in</Button><Button href="/register" variant="secondary">Create account</Button></div></div>
      ) : (
        <form onSubmit={submit} className="space-y-5">
          <TextInput label="Access code" required value={code} onChange={(e) => setCode(e.target.value)} placeholder="ESSIE-XXXX-XXXX-XXXX" />
          <Button className="w-full">Redeem code</Button>
          {res && <p role="status" className={`text-sm p-3 ${res.ok ? "bg-moss-soft text-moss-deep" : "bg-clay-soft text-clay"}`}>{res.message} {res.ok && <Link href="/my-workbook" className="underline">Open workbook</Link>}</p>}
        </form>
      )}
      <div className="mt-10 p-4 bg-moss-soft text-sm text-moss-deep"><p className="font-medium mb-1">Prototype demo codes</p>
        <ul className="space-y-1 font-mono text-xs"><li>ESSIE-DEMO-7K2M-9QXA — valid</li><li>ESSIE-USED-4HN8-2LPB — already used</li><li>ESSIE-OLDX-5TR3-8WCD — expired</li></ul></div>
    </Container>
  );
}
