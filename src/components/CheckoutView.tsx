"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Banknote,
  Check,
  ChevronRight,
  Loader2,
  Lock,
  Minus,
  Plus,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useCart } from "./CartProvider";
import { formatINR } from "@/lib/format";
import type { Order, PaymentMethod, Settings } from "@/lib/types";

const STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];

type Fields = {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  notes: string;
};

const EMPTY_FIELDS: Fields = {
  name: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  notes: "",
};

function normalizedPhone(value: string): string {
  let digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}

function validate(fields: Fields): Record<string, string> {
  const errors: Record<string, string> = {};
  if (fields.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!/^[6-9]\d{9}$/.test(normalizedPhone(fields.phone))) {
    errors.phone = "Enter a valid 10-digit mobile number.";
  }
  if (fields.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = "Enter a valid email address, or leave it blank.";
  }
  if (fields.address.trim().length < 5) errors.address = "Please enter your complete address.";
  if (fields.city.trim().length < 2) errors.city = "Please enter your city.";
  if (!fields.state) errors.state = "Please select your state.";
  if (!/^\d{6}$/.test(fields.pincode.trim())) errors.pincode = "Enter a valid 6-digit PIN code.";
  return errors;
}

export default function CheckoutView({ settings }: { settings: Settings }) {
  const router = useRouter();
  const { items, subtotal, hydrated, updateQuantity, removeItem, clearCart, openCart } = useCart();
  const [fields, setFields] = useState<Fields>(EMPTY_FIELDS);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [payment, setPayment] = useState<PaymentMethod>("cod");

  const shipping =
    items.length === 0 ? 0 : settings.freeShippingAbove > 0 && subtotal >= settings.freeShippingAbove ? 0 : settings.shippingFee;
  const total = subtotal + shipping;
  const remaining = Math.max(0, settings.freeShippingAbove - subtotal);
  const progress =
    settings.freeShippingAbove > 0 ? Math.min(100, (subtotal / settings.freeShippingAbove) * 100) : 100;

  const setField = (key: keyof Fields, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (formError) setFormError("");
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(fields);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setFormError("Please check the highlighted fields and try again.");
      const first = Object.keys(nextErrors)[0];
      const el = document.querySelector<HTMLElement>(`[name="${first}"]`);
      el?.focus();
      return;
    }
    if (items.length === 0) return;

    setSubmitting(true);
    setFormError("");
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          payment,
          items: items.map((line) => ({ id: line.id, quantity: line.quantity })),
          customer: {
            name: fields.name,
            phone: fields.phone,
            email: fields.email,
            address: fields.address,
            city: fields.city,
            state: fields.state,
            pincode: fields.pincode,
            notes: fields.notes,
          },
        }),
      });
      const data = (await response.json().catch(() => ({}))) as { order?: Order; error?: string };
      if (!response.ok || !data.order) {
        throw new Error(data.error || "We could not place your order. Please try again.");
      }
      try {
        window.sessionStorage.setItem("deepamrit-last-order", JSON.stringify(data.order));
      } catch {
        // sessionStorage may be unavailable; the confirmation page still shows the order ID
      }
      setPlaced(true);
      clearCart();
      router.push(`/order/${data.order.id}`);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "We could not place your order. Please try again.");
      setSubmitting(false);
    }
  };

  if (!hydrated || placed) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center bg-cream px-5 py-20">
        <div className="flex flex-col items-center text-center">
          <Loader2 className="h-7 w-7 animate-spin text-saffron" aria-hidden />
          <p className="mt-4 text-sm font-medium text-clay">
            {placed ? "Placing your order and opening your confirmation…" : "Opening your bag…"}
          </p>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="bg-cream py-16 md:py-24">
        <div className="container-x">
          <div className="mx-auto flex max-w-xl flex-col items-center rounded-[2rem] border border-espresso/8 bg-ivory px-6 py-16 text-center shadow-card">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-sand">
              <ShoppingBag className="h-8 w-8 text-saffron" strokeWidth={1.4} aria-hidden />
            </div>
            <h1 className="display-title mt-5 text-[1.8rem] text-espresso">Your bag is empty.</h1>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-clay">
              Add a puja essential to your bag before heading to checkout.
            </p>
            <Link href="/shop" className="btn btn-primary mt-7">
              Explore the collection
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const fieldClass = (key: keyof Fields) => `field${errors[key] ? " !border-maroon" : ""}`;

  return (
    <section className="relative overflow-hidden bg-cream py-10 md:py-16">
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 opacity-30">
        <div className="mandala absolute inset-0" />
      </div>
      <div className="container-x relative">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-[11px] font-medium tracking-[0.08em] text-clay uppercase"
        >
          <Link href="/" className="transition-colors hover:text-saffron">
            Home
          </Link>
          <span className="text-clay/40">/</span>
          <Link href="/shop" className="transition-colors hover:text-saffron">
            Shop
          </Link>
          <span className="text-clay/40">/</span>
          <span className="text-espresso">Checkout</span>
        </nav>

        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Checkout</p>
            <h1 className="display-title mt-3 text-[1.9rem] text-espresso sm:text-[2.2rem]">
              Almost there. <em className="text-saffron">One last step.</em>
            </h1>
          </div>
          <button
            type="button"
            onClick={openCart}
            className="inline-flex items-center gap-1.5 self-start text-[11.5px] font-semibold tracking-[0.1em] text-clay uppercase underline-offset-4 transition-colors hover:text-saffron hover:underline md:self-auto md:pb-2"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            Edit bag
          </button>
        </div>

        <div className="mt-9 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          {/* Form */}
          <form id="checkout-form" onSubmit={onSubmit} noValidate className="space-y-5">
            {formError && (
              <div
                role="alert"
                className="rounded-2xl border border-maroon/20 bg-maroon/[0.06] px-4 py-3.5 text-sm font-medium text-maroon"
              >
                {formError}
              </div>
            )}

            {/* Contact */}
            <div className="rounded-[1.75rem] border border-espresso/8 bg-ivory p-5 shadow-card sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-espresso font-display text-base font-semibold text-cream">
                  1
                </span>
                <div>
                  <h2 className="font-display text-[1.6rem] leading-none font-semibold text-espresso">Contact details</h2>
                  <p className="mt-1 text-xs text-clay">We will use these to send delivery updates.</p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="co-name" className="field-label">
                    Full name *
                  </label>
                  <input
                    id="co-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={fields.name}
                    onChange={(event) => setField("name", event.target.value)}
                    placeholder="Aarav Sharma"
                    className={fieldClass("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "co-name-error" : undefined}
                  />
                  {errors.name && (
                    <p id="co-name-error" className="mt-1.5 text-[11.5px] font-medium text-maroon">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="co-phone" className="field-label">
                    Mobile number *
                  </label>
                  <input
                    id="co-phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    value={fields.phone}
                    onChange={(event) => setField("phone", event.target.value)}
                    placeholder="98765 43210"
                    className={fieldClass("phone")}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "co-phone-error" : undefined}
                  />
                  {errors.phone && (
                    <p id="co-phone-error" className="mt-1.5 text-[11.5px] font-medium text-maroon">
                      {errors.phone}
                    </p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="co-email" className="field-label">
                    Email address <span className="normal-case opacity-70">(optional)</span>
                  </label>
                  <input
                    id="co-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={fields.email}
                    onChange={(event) => setField("email", event.target.value)}
                    placeholder="you@example.com"
                    className={fieldClass("email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "co-email-error" : undefined}
                  />
                  {errors.email && (
                    <p id="co-email-error" className="mt-1.5 text-[11.5px] font-medium text-maroon">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="rounded-[1.75rem] border border-espresso/8 bg-ivory p-5 shadow-card sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-espresso font-display text-base font-semibold text-cream">
                  2
                </span>
                <div>
                  <h2 className="font-display text-[1.6rem] leading-none font-semibold text-espresso">Delivery address</h2>
                  <p className="mt-1 text-xs text-clay">We deliver across India.</p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-6">
                <div className="sm:col-span-6">
                  <label htmlFor="co-address" className="field-label">
                    Flat, house no., street, area *
                  </label>
                  <textarea
                    id="co-address"
                    name="address"
                    rows={2}
                    autoComplete="street-address"
                    value={fields.address}
                    onChange={(event) => setField("address", event.target.value)}
                    placeholder="B-204, Shanti Residency, MG Road"
                    className={`${fieldClass("address")} resize-y`}
                    aria-invalid={Boolean(errors.address)}
                    aria-describedby={errors.address ? "co-address-error" : undefined}
                  />
                  {errors.address && (
                    <p id="co-address-error" className="mt-1.5 text-[11.5px] font-medium text-maroon">
                      {errors.address}
                    </p>
                  )}
                </div>
                <div className="sm:col-span-3">
                  <label htmlFor="co-city" className="field-label">
                    City *
                  </label>
                  <input
                    id="co-city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    value={fields.city}
                    onChange={(event) => setField("city", event.target.value)}
                    placeholder="Pune"
                    className={fieldClass("city")}
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={errors.city ? "co-city-error" : undefined}
                  />
                  {errors.city && (
                    <p id="co-city-error" className="mt-1.5 text-[11.5px] font-medium text-maroon">
                      {errors.city}
                    </p>
                  )}
                </div>
                <div className="sm:col-span-3">
                  <label htmlFor="co-state" className="field-label">
                    State *
                  </label>
                  <select
                    id="co-state"
                    name="state"
                    autoComplete="address-level1"
                    value={fields.state}
                    onChange={(event) => setField("state", event.target.value)}
                    className={`${fieldClass("state")} ${fields.state ? "" : "text-clay/70"}`}
                    aria-invalid={Boolean(errors.state)}
                    aria-describedby={errors.state ? "co-state-error" : undefined}
                  >
                    <option value="">Select your state</option>
                    {STATES.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                  {errors.state && (
                    <p id="co-state-error" className="mt-1.5 text-[11.5px] font-medium text-maroon">
                      {errors.state}
                    </p>
                  )}
                </div>
                <div className="sm:col-span-3">
                  <label htmlFor="co-pincode" className="field-label">
                    PIN code *
                  </label>
                  <input
                    id="co-pincode"
                    name="pincode"
                    type="text"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    maxLength={6}
                    value={fields.pincode}
                    onChange={(event) => setField("pincode", event.target.value.replace(/\D/g, "").slice(0, 6))}
                    placeholder="411001"
                    className={fieldClass("pincode")}
                    aria-invalid={Boolean(errors.pincode)}
                    aria-describedby={errors.pincode ? "co-pincode-error" : undefined}
                  />
                  {errors.pincode && (
                    <p id="co-pincode-error" className="mt-1.5 text-[11.5px] font-medium text-maroon">
                      {errors.pincode}
                    </p>
                  )}
                </div>
                <div className="sm:col-span-3">
                  <label htmlFor="co-notes" className="field-label">
                    Order notes <span className="normal-case opacity-70">(optional)</span>
                  </label>
                  <input
                    id="co-notes"
                    name="notes"
                    type="text"
                    value={fields.notes}
                    onChange={(event) => setField("notes", event.target.value)}
                    placeholder="Landmark, delivery time, gift note…"
                    className="field"
                  />
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="rounded-[1.75rem] border border-espresso/8 bg-ivory p-5 shadow-card sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-espresso font-display text-base font-semibold text-cream">
                  3
                </span>
                <div>
                  <h2 className="font-display text-[1.6rem] leading-none font-semibold text-espresso">Payment method</h2>
                  <p className="mt-1 text-xs text-clay">Pay at your door or scan the UPI QR code.</p>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {(
                  [
                    {
                      value: "cod" as const,
                      icon: Banknote,
                      title: "Cash on Delivery",
                      text: "Pay in cash when your order reaches your door.",
                    },
                    {
                      value: "upi" as const,
                      icon: QrCode,
                      title: "UPI / QR Code",
                      text: "Scan the QR with any UPI app and pay instantly.",
                    },
                  ] as const
                ).map((option) => {
                  const active = payment === option.value;
                  return (
                    <label
                      key={option.value}
                      className={`flex cursor-pointer items-start gap-3.5 rounded-2xl border-2 p-4 transition-all duration-200 ${
                        active
                          ? "border-saffron/60 bg-saffron/[0.06] shadow-[0_10px_28px_-20px_rgba(217,106,31,0.7)]"
                          : "border-espresso/10 bg-cream/40 hover:border-espresso/25"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={option.value}
                        checked={active}
                        onChange={() => setPayment(option.value)}
                        className="sr-only"
                        disabled={submitting}
                      />
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                          active ? "border-saffron bg-saffron text-white" : "border-espresso/20 bg-ivory"
                        }`}
                      >
                        {active && <Check className="h-3 w-3" strokeWidth={3} aria-hidden />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2 font-semibold text-espresso">
                          <option.icon className="h-4 w-4 text-saffron" aria-hidden />
                          {option.title}
                        </span>
                        <span className="mt-1 block text-[12.5px] leading-relaxed text-clay">{option.text}</span>
                      </span>
                    </label>
                  );
                })}
              </div>

              {payment === "upi" && (
                <div className="mt-4 flex flex-col items-center gap-4 rounded-2xl border border-gold/30 bg-cream/60 p-5 text-center sm:flex-row sm:text-left">
                  <span className="arch-sm relative h-[168px] w-[168px] shrink-0 overflow-hidden border-4 border-ivory bg-ivory shadow-card">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/upi-qr.svg"
                      alt="Demo UPI QR code"
                      width={168}
                      height={168}
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="inline-flex items-center gap-2 font-display text-[1.4rem] leading-none text-espresso">
                      <QrCode className="h-4 w-4 text-saffron" aria-hidden />
                      Scan &amp; pay {formatINR(total)}
                    </span>
                    <span className="mt-2 block text-[12.5px] leading-relaxed text-clay">
                      Open any UPI app (GPay, PhonePe, Paytm), scan this QR code and complete the payment. Then place
                      your order below.
                    </span>
                    <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] text-cocoa uppercase">
                      Demo QR — UPI ID coming soon
                    </span>
                  </span>
                </div>
              )}

              <p className="mt-3 flex items-start gap-2 text-[11.5px] leading-relaxed text-clay/85">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden />
                Our team may call you to confirm your order before dispatch.
              </p>
            </div>
          </form>

          {/* Summary */}
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="overflow-hidden rounded-[1.75rem] border border-espresso/8 bg-ivory shadow-soft">
              <div className="flex items-center justify-between gap-3 border-b border-espresso/8 px-5 py-4 sm:px-6">
                <h2 className="font-display text-[1.6rem] leading-none font-semibold text-espresso">Order summary</h2>
                <span className="rounded-full bg-sand px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-clay uppercase">
                  {items.reduce((sum, line) => sum + line.quantity, 0)} items
                </span>
              </div>

              <ul className="max-h-[300px] space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
                {items.map((line) => {
                  const maxQty = Math.max(1, Math.min(10, line.stock));
                  return (
                    <li key={line.id} className="flex items-start gap-3.5">
                      <div className="relative h-[76px] w-[62px] shrink-0 overflow-hidden rounded-xl bg-sand">
                        <Image src={line.image} alt={line.name} fill sizes="62px" className="object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <Link
                              href={`/product/${line.slug}`}
                              className="block font-display text-[1.12rem] leading-tight font-semibold text-espresso hover:text-saffron"
                            >
                              {line.name}
                            </Link>
                            <p className="mt-0.5 text-[10.5px] tracking-[0.08em] text-clay uppercase">{line.weight}</p>
                          </div>
                          <p className="shrink-0 text-sm font-semibold text-espresso tabular-nums">
                            {formatINR(line.price * line.quantity)}
                          </p>
                        </div>
                        <div className="mt-2.5 flex items-center gap-2">
                          <div className="flex items-center rounded-full border border-espresso/12 bg-cream">
                            <button
                              type="button"
                              onClick={() => updateQuantity(line.id, line.quantity - 1)}
                              disabled={line.quantity <= 1 || submitting}
                              aria-label={`Decrease ${line.name} quantity`}
                              className="flex h-7 w-7 items-center justify-center rounded-full text-espresso transition-colors hover:bg-sand disabled:opacity-35"
                            >
                              <Minus className="h-3 w-3" aria-hidden />
                            </button>
                            <span className="w-6 text-center text-xs font-semibold tabular-nums">{line.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(line.id, line.quantity + 1)}
                              disabled={line.quantity >= maxQty || submitting}
                              aria-label={`Increase ${line.name} quantity`}
                              className="flex h-7 w-7 items-center justify-center rounded-full text-espresso transition-colors hover:bg-sand disabled:opacity-35"
                            >
                              <Plus className="h-3 w-3" aria-hidden />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(line.id)}
                            disabled={submitting}
                            className="text-[11px] font-medium text-clay underline-offset-4 transition-colors hover:text-maroon hover:underline disabled:opacity-50"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="border-t border-espresso/8 bg-cream/50 px-5 py-5 sm:px-6">
                {settings.freeShippingAbove > 0 && (
                  <div className="mb-4 rounded-xl bg-ivory px-3.5 py-3">
                    <div className="flex items-center gap-2 text-[11.5px] font-medium text-clay">
                      <Truck className="h-4 w-4 shrink-0 text-saffron" aria-hidden />
                      {remaining <= 0 ? (
                        <span className="text-espresso">Free shipping unlocked on this order.</span>
                      ) : (
                        <span>
                          Add <strong className="font-semibold text-espresso">{formatINR(remaining)}</strong> more for
                          free shipping.
                        </span>
                      )}
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-sand">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-flame to-saffron transition-[width] duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                )}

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
                      {formatINR(total)}
                    </dd>
                  </div>
                </dl>

                <button
                  type="submit"
                  form="checkout-form"
                  disabled={submitting}
                  className="btn btn-primary mt-5 w-full"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                      Placing your order…
                    </>
                  ) : (
                    <>
                      <Lock className="h-4 w-4" aria-hidden />
                      Place order • {formatINR(total)}
                    </>
                  )}
                </button>

                <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-clay/85">
                  <ShieldCheck className="h-3.5 w-3.5 text-leaf" aria-hidden />
                  {payment === "upi" ? "Pay by UPI QR code" : "Cash on delivery • No advance payment"}
                </p>
                <p className="mt-2 text-center text-[10.5px] leading-relaxed text-clay/70">
                  By placing this order, you agree to be contacted on the number provided for delivery updates.
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-clay/80">
              <button
                type="button"
                onClick={openCart}
                className="inline-flex items-center gap-1 underline-offset-4 transition-colors hover:text-saffron hover:underline"
              >
                Review bag
                <ChevronRight className="h-3 w-3" aria-hidden />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
