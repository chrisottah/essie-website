"use client";
import { Button, Container, Empty, PageHeader, gbp } from "@/components/ui";
import { useApp } from "@/lib/store";
import { DELIVERY_PRICE } from "@/lib/content/site";
export default function Basket() {
  const { s, setQty } = useApp();
  const lines = s.basket.map((b) => ({ ...b, v: s.variants.find((v) => v.id === b.variantId)! }));
  const sub = lines.reduce((a, l) => a + l.qty * l.v.priceGBP, 0);
  const ship = lines.some((l) => l.v.kind === "physical") ? DELIVERY_PRICE : 0;
  return (
    <Container narrow>
      <PageHeader title="Your basket" />
      {lines.length === 0 ? <Empty>Your basket is empty. <a className="text-moss underline" href="/books/autism-self-help-guide">View the book</a></Empty> : (
        <>
          <div className="border-t border-ink">
            {lines.map((l) => (
              <div key={l.variantId} className="flex items-center justify-between gap-4 py-6 border-b border-line">
                <div><p className="font-serif text-xl">Autism Self-Help Guide</p><p className="text-sm text-ink-3">{l.v.name}</p></div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-line"><button aria-label="Decrease" className="px-3 py-1 cursor-pointer" onClick={() => setQty(l.variantId, l.qty - 1)}>–</button><span className="px-2 min-w-6 text-center">{l.qty}</span><button aria-label="Increase" className="px-3 py-1 cursor-pointer" onClick={() => setQty(l.variantId, l.qty + 1)}>+</button></div>
                  <span className="w-16 text-right">{gbp(l.qty * l.v.priceGBP)}</span>
                </div>
              </div>
            ))}
          </div>
          <dl className="mt-6 ml-auto max-w-xs space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-ink-2">Subtotal</dt><dd>{gbp(sub)}</dd></div>
            <div className="flex justify-between"><dt className="text-ink-2">UK delivery</dt><dd>{ship ? gbp(ship) : "Not required"}</dd></div>
            <div className="flex justify-between border-t border-line pt-3 text-base font-medium"><dt>Total</dt><dd>{gbp(sub + ship)}</dd></div>
          </dl>
          <div className="mt-8 text-right"><Button href="/checkout">Continue to checkout</Button></div>
        </>
      )}
    </Container>
  );
}
