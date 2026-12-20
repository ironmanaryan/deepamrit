"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { useCart } from "./CartProvider";
import { formatINR } from "@/lib/format";
import type { Settings } from "@/lib/types";

export default function CartDrawer({ settings }: { settings: Settings }) {
  const { items, isOpen, closeCart, subtotal, count, updateQuantity, removeItem, hydrated } = useCart();
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    closeCart();
  }, [pathname, closeCart]);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, closeCart]);

  const freeAbove = settings.freeShippingAbove;
  const shipping = freeAbove > 0 && subtotal >= freeAbove ? 0 : settings.shippingFee;
  const remaining = Math.max(0, freeAbove - subtotal);
  const progress = freeAbove > 0 ? Math.min(100, (subtotal / freeAbove) * 100) : 100;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[90]">
          <motion.button
            type="button"
            aria-label="Close shopping bag"
            onClick={closeCart}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 h-full w-full cursor-default bg-espresso/45 backdrop-blur-[3px]"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            initial={reduceMotion ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{ type: "spring", damping: 34, stiffness: 320, mass: 0.9 }}
            className="absolute top-0 right-0 flex h-full w-full max-w-[440px] flex-col bg-cream shadow-[-24px_0_70px_-30px_rgba(43,23,14,0.5)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-espresso/8 px-5 py-5 sm:px-6">
              <div>
                <h2 className="font-display text-[1.7rem] leading-none font-semibold text-espresso">
                  Your bag
                </h2>
                <p className="mt-1.5 text-[11px] font-medium tracking-[0.16em] text-clay uppercase">
                  {hydrated ? `${count} ${count === 1 ? "item" : "items"}` : " "}
                </p>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close bag"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-espresso/12 text-espresso transition-colors hover:bg-espresso hover:text-cream"
              >
                <X className="h-[18px] w-[18px]" aria-hidden />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-sand">
                  <div className="absolute inset-0 rounded-full bg-saffron/15 blur-xl" />
                  <ShoppingBag className="relative h-9 w-9 text-saffron" strokeWidth={1.4} aria-hidden />
                </div>
                <h3 className="font-display text-[1.5rem] font-semibold text-espresso">A little light awaits.</h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-clay">
                  Your bag is empty. Add a puja essential and bring some warmth to your daily ritual.
                </p>
                <Link href="/shop" onClick={closeCart} className="btn btn-primary mt-7">
                  Explore the collection
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            ) : (
              <>
                {/* Free shipping meter */}
                <div className="border-b border-espresso/8 bg-ivory/70 px-5 py-4 sm:px-6">
                  <div className="flex items-center gap-2 text-xs text-clay">
                    <Truck className="h-4 w-4 shrink-0 text-saffron" aria-hidden />
                    {freeAbove <= 0 || remaining <= 0 ? (
                      <span className="font-medium text-espresso">You have unlocked free shipping.</span>
                    ) : (
                      <span>
                        Add <strong className="font-semibold text-espresso">{formatINR(remaining)}</strong> more for free
                        shipping.
                      </span>
                    )}
                  </div>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-sand">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-flame to-saffron"
                      initial={false}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                    />
                  </div>
                </div>

                {/* Lines */}
                <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
                  <ul className="space-y-5">
                    <AnimatePresence initial={false}>
                      {items.map((line) => {
                        const maxQty = Math.max(1, Math.min(10, line.stock));
                        return (
                          <motion.li
                            key={line.id}
                            layout={!reduceMotion}
                            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduceMotion ? undefined : { opacity: 0, x: 30, height: 0, marginBottom: 0 }}
                            transition={{ duration: 0.25 }}
                            className="flex gap-4"
                          >
                            <Link
                              href={`/product/${line.slug}`}
                              onClick={closeCart}
                              className="relative h-[104px] w-[84px] shrink-0 overflow-hidden rounded-2xl bg-sand"
                            >
                              <Image
                                src={line.image}
                                alt={line.name}
                                fill
                                sizes="84px"
                                className="object-cover transition-transform duration-500 hover:scale-105"
                              />
                            </Link>
                            <div className="flex min-w-0 flex-1 flex-col">
                              <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                  <Link
                                    href={`/product/${line.slug}`}
                                    onClick={closeCart}
                                    className="block truncate font-display text-[1.2rem] leading-tight font-semibold text-espresso hover:text-saffron"
                                  >
                                    {line.name}
                                  </Link>
                                  <p className="mt-1 text-[11px] tracking-[0.08em] text-clay uppercase">{line.weight}</p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => removeItem(line.id)}
                                  aria-label={`Remove ${line.name} from bag`}
                                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-clay transition-colors hover:bg-maroon/8 hover:text-maroon"
                                >
                                  <Trash2 className="h-4 w-4" aria-hidden />
                                </button>
                              </div>
                              <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                                <div className="flex items-center rounded-full border border-espresso/12 bg-ivory">
                                  <button
                                    type="button"
                                    onClick={() => updateQuantity(line.id, line.quantity - 1)}
                                    disabled={line.quantity <= 1}
                                    aria-label={`Decrease ${line.name} quantity`}
                                    className="flex h-8 w-8 items-center justify-center rounded-full text-espresso transition-colors hover:bg-sand disabled:opacity-35"
                                  >
                                    <Minus className="h-3.5 w-3.5" aria-hidden />
                                  </button>
                                  <span className="w-7 text-center text-sm font-semibold tabular-nums" aria-live="polite">
                                    {line.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => updateQuantity(line.id, line.quantity + 1)}
                                    disabled={line.quantity >= maxQty}
                                    aria-label={`Increase ${line.name} quantity`}
                                    className="flex h-8 w-8 items-center justify-center rounded-full text-espresso transition-colors hover:bg-sand disabled:opacity-35"
                                  >
                                    <Plus className="h-3.5 w-3.5" aria-hidden />
                                  </button>
                                </div>
                                <p className="text-sm font-semibold text-espresso tabular-nums">
                                  {formatINR(line.price * line.quantity)}
                                </p>
                              </div>
                            </div>
                          </motion.li>
                        );
                      })}
                    </AnimatePresence>
                  </ul>
                </div>

                {/* Summary */}
                <div className="border-t border-espresso/8 bg-ivory/80 px-5 pt-5 pb-6 sm:px-6">
                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between text-clay">
                      <dt>Subtotal</dt>
                      <dd className="font-medium text-espresso tabular-nums">{formatINR(subtotal)}</dd>
                    </div>
                    <div className="flex justify-between text-clay">
                      <dt>Shipping</dt>
                      <dd className="font-medium text-espresso tabular-nums">
                        {shipping === 0 ? "Free" : formatINR(shipping)}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between border-t border-dashed border-espresso/15 pt-3">
                      <dt className="font-display text-2xl font-semibold text-espresso">Total</dt>
                      <dd className="font-display text-2xl font-semibold text-espresso tabular-nums">
                        {formatINR(subtotal + shipping)}
                      </dd>
                    </div>
                  </dl>
                  <Link href="/checkout" onClick={closeCart} className="btn btn-primary mt-5 w-full">
                    Continue to checkout
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="mt-3 w-full text-center text-[12px] font-medium tracking-[0.08em] text-clay underline-offset-4 transition-colors hover:text-espresso hover:underline"
                  >
                    Continue shopping
                  </button>
                  <p className="mt-4 text-center text-[11px] text-clay/80">
                    Cash on Delivery and UPI available across India.
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
