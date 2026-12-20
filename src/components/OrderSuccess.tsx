"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Check,
  CreditCard,
  Loader2,
  MapPin,
  PackageCheck,
  Phone,
  QrCode,
  ShoppingBag,
} from "lucide-react";
import { formatDateTime, formatINR } from "@/lib/format";
import { PAYMENT_LABELS, type Order } from "@/lib/types";

export default function OrderSuccess({ orderId }: { orderId: string }) {
  const reduce = useReducedMotion();
  const [order, setOrder] = useState<Order | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem("deepamrit-last-order");
      if (raw) {
        const parsed = JSON.parse(raw) as Order;
        if (parsed && parsed.id === orderId && Array.isArray(parsed.items)) {
          setOrder(parsed);
        }
      }
    } catch {
      // ignore malformed storage
    }
    setChecked(true);
  }, [orderId]);

  if (!checked) {
    return (
      <section className="flex min-h-[55vh] items-center justify-center bg-cream px-5 py-20">
        <Loader2 className="h-7 w-7 animate-spin text-saffron" aria-hidden />
      </section>
    );
  }

  if (!order) {
    return (
      <section className="bg-cream py-16 md:py-24">
        <div className="container-x">
          <div className="mx-auto flex max-w-xl flex-col items-center rounded-[2rem] border border-espresso/8 bg-ivory px-6 py-16 text-center shadow-card">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-leaf/10 text-leaf">
              <PackageCheck className="h-9 w-9" strokeWidth={1.5} aria-hidden />
            </div>
            <p className="eyebrow eyebrow-center mt-6 justify-center">Order reference</p>
            <h1 className="display-title mt-3 text-[1.8rem] text-espresso">Thank you for your order.</h1>
            <p className="mt-3 text-sm text-clay">Your order reference is</p>
            <p className="mt-2 rounded-full bg-sand px-5 py-2 font-display text-2xl font-semibold tracking-wide text-espresso">
              {orderId}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-clay">
              Please keep this reference handy. If you need any help, contact us and share this order ID.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href="/shop" className="btn btn-primary">
                Continue shopping
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const firstName = order.customer.name.split(" ")[0] || "Friend";
  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <section className="relative overflow-hidden bg-cream py-12 md:py-20">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-saffron/10 blur-3xl" />
      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={reduce ? false : { scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", damping: 16, stiffness: 220 }}
            className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-leaf text-white shadow-[0_18px_35px_-16px_rgba(76,107,69,0.75)]"
          >
            <motion.span
              initial={reduce ? false : { scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring", damping: 12, stiffness: 240 }}
              className="flex"
            >
              <Check className="h-9 w-9" strokeWidth={2.6} aria-hidden />
            </motion.span>
          </motion.div>

          <p className="eyebrow eyebrow-center mt-7 justify-center">Order confirmed</p>
          <h1 className="display-title mt-3 text-[1.9rem] text-espresso sm:text-[2.2rem] lg:text-[2.5rem]">
            Thank you, <em className="text-saffron">{firstName}.</em>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-clay">
            Your order is placed. We will call you on{" "}
            <strong className="font-semibold text-espresso">{order.customer.phone}</strong> to confirm the delivery
            details before dispatch.
          </p>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6, ease: "easeOut" }}
          className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-[2rem] border border-espresso/8 bg-ivory shadow-soft"
        >
          <div className="flex flex-col gap-3 border-b border-espresso/8 bg-cream/50 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div>
              <p className="text-[10px] font-bold tracking-[0.18em] text-clay uppercase">Order ID</p>
              <p className="mt-1 font-display text-[1.7rem] leading-none font-semibold tracking-wide text-espresso">
                {order.id}
              </p>
            </div>
            <div className="sm:text-right">
              <p className="text-[10px] font-bold tracking-[0.18em] text-clay uppercase">Placed on</p>
              <p className="mt-1 text-sm font-medium text-espresso">{formatDateTime(order.createdAt)}</p>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-saffron/12 px-3 py-1.5 text-[10px] font-bold tracking-[0.12em] text-saffron uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-saffron" />
              New order
            </span>
          </div>

          <div className="grid gap-8 px-5 py-6 sm:px-7 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="text-[10.5px] font-bold tracking-[0.18em] text-saffron uppercase">
                Your order ({itemCount} {itemCount === 1 ? "item" : "items"})
              </h2>
              <ul className="mt-4 divide-y divide-espresso/8">
                {order.items.map((item) => (
                  <li key={item.productId} className="flex items-center gap-3.5 py-3.5 first:pt-0">
                    <Link
                      href={`/product/${item.slug}`}
                      className="relative h-[70px] w-[56px] shrink-0 overflow-hidden rounded-xl bg-sand"
                    >
                      <Image src={item.image} alt={item.name} fill sizes="56px" className="object-cover" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-[1.15rem] leading-tight font-semibold text-espresso">{item.name}</p>
                      <p className="mt-0.5 text-[10.5px] tracking-[0.08em] text-clay uppercase">
                        {item.weight} • Qty {item.quantity}
                      </p>
                    </div>
                    <p className="shrink-0 text-sm font-semibold text-espresso tabular-nums">
                      {formatINR(item.price * item.quantity)}
                    </p>
                  </li>
                ))}
              </ul>

              <dl className="mt-4 space-y-2 border-t border-dashed border-espresso/15 pt-4 text-sm">
                <div className="flex justify-between text-clay">
                  <dt>Subtotal</dt>
                  <dd className="font-medium text-espresso tabular-nums">{formatINR(order.subtotal)}</dd>
                </div>
                <div className="flex justify-between text-clay">
                  <dt>Shipping</dt>
                  <dd className="font-medium text-espresso tabular-nums">
                    {order.shipping === 0 ? "Free" : formatINR(order.shipping)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between pt-1">
                  <dt className="font-display text-2xl font-semibold text-espresso">Total</dt>
                  <dd className="font-display text-2xl font-semibold text-espresso tabular-nums">
                    {formatINR(order.total)}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="space-y-5">
              <div className="rounded-2xl border border-espresso/8 bg-cream/60 p-4">
                <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.16em] text-saffron uppercase">
                  <MapPin className="h-3.5 w-3.5" aria-hidden />
                  Delivery address
                </div>
                <p className="mt-2.5 text-sm leading-relaxed font-semibold text-espresso">{order.customer.name}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-clay">
                  {order.customer.address}
                  <br />
                  {order.customer.city}, {order.customer.state} — {order.customer.pincode}
                </p>
                <p className="mt-3 flex items-center gap-2 border-t border-espresso/8 pt-3 text-[13px] text-clay">
                  <Phone className="h-3.5 w-3.5 text-saffron" aria-hidden />
                  {order.customer.phone}
                </p>
                {order.customer.email && <p className="mt-1.5 text-[12px] break-all text-clay">{order.customer.email}</p>}
              </div>

              <div className="rounded-2xl border border-espresso/8 bg-cream/60 p-4">
                <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.16em] text-saffron uppercase">
                  {order.payment === "upi" ? (
                    <QrCode className="h-3.5 w-3.5" aria-hidden />
                  ) : (
                    <CreditCard className="h-3.5 w-3.5" aria-hidden />
                  )}
                  Payment
                </div>
                <p className="mt-2.5 text-sm font-semibold text-espresso">
                  {PAYMENT_LABELS[order.payment] ?? PAYMENT_LABELS.cod}
                </p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-clay">
                  {order.payment === "upi"
                    ? `Pay ${formatINR(order.total)} via UPI QR code. We will confirm your payment on call before dispatch.`
                    : `Pay ${formatINR(order.total)} in cash when your order arrives.`}
                </p>
              </div>

              {order.customer.notes && (
                <div className="rounded-2xl border border-espresso/8 bg-cream/60 p-4">
                  <p className="text-[10px] font-bold tracking-[0.16em] text-saffron uppercase">Order note</p>
                  <p className="mt-2 text-[13px] leading-relaxed text-clay">{order.customer.notes}</p>
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-espresso/8 bg-cream/50 px-5 py-5 sm:px-7">
            <div className="grid gap-3 text-center text-[12px] text-clay sm:grid-cols-3 sm:text-left">
              <div className="flex items-center justify-center gap-2 sm:justify-start">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-espresso font-display text-xs font-semibold text-cream">
                  1
                </span>
                We confirm your order on call
              </div>
              <div className="flex items-center justify-center gap-2 sm:justify-start">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-espresso font-display text-xs font-semibold text-cream">
                  2
                </span>
                Packed with care and dispatched
              </div>
              <div className="flex items-center justify-center gap-2 sm:justify-start">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-espresso font-display text-xs font-semibold text-cream">
                  3
                </span>
                Delivered to your door
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="btn btn-primary">
            <ShoppingBag className="h-4 w-4" aria-hidden />
            Continue shopping
          </Link>
          <Link href="/contact" className="btn btn-outline">
            Need help with this order?
          </Link>
        </div>
      </div>
    </section>
  );
}
