"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Check,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useCart } from "./CartProvider";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";
import { discountPercent, formatINR } from "@/lib/format";
import type { Product, Settings } from "@/lib/types";

type ProductDetailProps = {
  product: Product;
  related: Product[];
  settings: Settings;
};

export default function ProductDetail({ product, related, settings }: ProductDetailProps) {
  const router = useRouter();
  const reduce = useReducedMotion();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);

  const available = product.inStock && product.stock > 0;
  const maxQty = Math.max(1, Math.min(10, product.stock));
  const off = discountPercent(product.price, product.mrp);
  const freeShipping = settings.freeShippingAbove > 0 && product.price >= settings.freeShippingAbove;

  const add = (open: boolean) => {
    if (!available) return;
    addItem(product, quantity, { open });
  };

  const buyNow = () => {
    if (!available) return;
    addItem(product, quantity, { open: false });
    router.push("/checkout");
  };

  return (
    <>
      <section className="relative overflow-hidden bg-cream py-8 md:py-12">
        <div className="pointer-events-none absolute top-20 -right-40 h-[34rem] w-[34rem] rounded-full bg-saffron/8 blur-3xl" />
        <div className="container-x relative">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[11px] font-medium tracking-[0.08em] text-clay uppercase"
          >
            <Link href="/" className="transition-colors hover:text-saffron">
              Home
            </Link>
            <span className="text-clay/40">/</span>
            <Link href="/shop" className="transition-colors hover:text-saffron">
              Shop
            </Link>
            <span className="text-clay/40">/</span>
            <span className="text-espresso">{product.name}</span>
          </nav>

          <div className="mt-8 grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 xl:gap-20">
            {/* Gallery */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="relative"
            >
              <div className="relative mx-auto w-full max-w-[520px] lg:sticky lg:top-32">
                <div className="pointer-events-none absolute top-1/2 left-1/2 h-[105%] w-[105%] -translate-x-1/2 -translate-y-1/2 opacity-40">
                  <div className="mandala absolute inset-0" />
                </div>
                <div className="arch relative aspect-[4/5] overflow-hidden border-[6px] border-ivory bg-sand shadow-soft">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 92vw, 520px"
                    className="object-cover"
                  />
                  {product.badge && (
                    <span className="absolute top-[25%] left-5 rounded-full border border-white/60 bg-ivory/95 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.16em] text-espresso uppercase shadow-sm backdrop-blur-sm">
                      {product.badge}
                    </span>
                  )}
                  {off > 0 && available && (
                    <span className="absolute top-[25%] right-5 rounded-full bg-saffron px-3 py-1.5 text-[10px] font-bold tracking-[0.1em] text-white uppercase shadow-sm">
                      {off}% off
                    </span>
                  )}
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3">
                  {[
                    { icon: Truck, label: freeShipping ? "Free shipping" : "COD available" },
                    { icon: ShieldCheck, label: "Sealed for freshness" },
                    { icon: ShoppingBag, label: "Secure checkout" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex flex-col items-center gap-2 rounded-2xl border border-espresso/8 bg-ivory/70 px-2 py-3.5 text-center text-[10px] font-semibold tracking-[0.06em] text-clay uppercase"
                    >
                      <item.icon className="h-4 w-4 text-saffron" aria-hidden />
                      {item.label}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Details */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[10.5px] font-bold tracking-[0.2em] text-saffron uppercase">{product.category}</span>
                <span className="h-1 w-1 rounded-full bg-gold" />
                <span className="text-[10.5px] font-semibold tracking-[0.12em] text-clay uppercase">{product.weight}</span>
              </div>

              <h1 className="display-title mt-3 text-[2rem] text-espresso sm:text-[2.4rem] lg:text-[2.8rem]">
                {product.name}
              </h1>
              {product.tagline && (
                <p className="mt-2.5 font-display text-[1.15rem] leading-snug text-cocoa italic">{product.tagline}</p>
              )}

              <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-[1.55rem] font-semibold text-espresso tabular-nums">{formatINR(product.price)}</span>
                {off > 0 && (
                  <>
                    <span className="text-base text-clay/70 line-through tabular-nums">{formatINR(product.mrp)}</span>
                    <span className="rounded-full bg-leaf/10 px-2.5 py-1 text-[10px] font-bold tracking-[0.1em] text-leaf uppercase">
                      Save {formatINR(product.mrp - product.price)}
                    </span>
                  </>
                )}
              </div>
              <p className="mt-1.5 text-[11px] tracking-[0.04em] text-clay/80">Inclusive of all taxes</p>

              <p className="mt-6 text-[15px] leading-relaxed text-clay">{product.description}</p>

              <div className="mt-6 flex items-center gap-2.5 text-[12px] font-medium">
                {available ? (
                  product.stock <= 5 ? (
                    <>
                      <span className="h-2 w-2 rounded-full bg-maroon" />
                      <span className="text-maroon">Only {product.stock} left in stock</span>
                    </>
                  ) : (
                    <>
                      <span className="h-2 w-2 rounded-full bg-leaf" />
                      <span className="text-leaf">In stock — ready to ship</span>
                    </>
                  )
                ) : (
                  <>
                    <span className="h-2 w-2 rounded-full bg-maroon" />
                    <span className="text-maroon">Currently sold out</span>
                  </>
                )}
              </div>

              {/* Quantity + CTAs */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-stretch">
                <div className="flex h-[52px] shrink-0 items-center justify-between rounded-full border border-espresso/15 bg-ivory px-2 sm:w-[132px]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1 || !available}
                    aria-label="Decrease quantity"
                    className="flex h-9 w-9 items-center justify-center rounded-full text-espresso transition-colors hover:bg-sand disabled:opacity-35"
                  >
                    <Minus className="h-4 w-4" aria-hidden />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold tabular-nums" aria-live="polite">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                    disabled={quantity >= maxQty || !available}
                    aria-label="Increase quantity"
                    className="flex h-9 w-9 items-center justify-center rounded-full text-espresso transition-colors hover:bg-sand disabled:opacity-35"
                  >
                    <Plus className="h-4 w-4" aria-hidden />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => add(true)}
                  disabled={!available}
                  className="btn btn-primary h-[52px] flex-1 !py-0"
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden />
                  {available ? "Add to bag" : "Sold out"}
                </button>

                <button
                  type="button"
                  onClick={buyNow}
                  disabled={!available}
                  className="btn btn-outline h-[52px] shrink-0 !py-0"
                >
                  Buy now
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              </div>

              <p className="mt-3 text-center text-[11.5px] text-clay/80 sm:text-left">
                Cash on Delivery and UPI are available across India.
                {settings.freeShippingAbove > 0 && (
                  <> Free delivery on orders above {formatINR(settings.freeShippingAbove)}.</>
                )}
              </p>

              {/* Highlights */}
              {product.features.length > 0 && (
                <div className="mt-8 rounded-[1.6rem] border border-espresso/8 bg-ivory/70 p-5 sm:p-6">
                  <h2 className="text-[10.5px] font-bold tracking-[0.2em] text-saffron uppercase">Why you will love it</h2>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-[13.5px] leading-snug text-cocoa">
                        <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-saffron/12 text-saffron">
                          <Check className="h-3 w-3" strokeWidth={2.6} aria-hidden />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Details */}
              <div className="mt-7 border-t border-espresso/10">
                {product.ingredients && (
                  <details className="faq-item group border-b border-espresso/10 py-5" open>
                    <summary className="flex items-center justify-between gap-4">
                      <span className="font-display text-[1.12rem] font-semibold text-espresso">
                        Ingredients &amp; care
                      </span>
                      <span className="faq-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-espresso/15 text-espresso transition-all duration-300">
                        <Plus className="h-4 w-4" aria-hidden />
                      </span>
                    </summary>
                    <p className="pt-3 pr-6 text-sm leading-relaxed text-clay">{product.ingredients}</p>
                  </details>
                )}
                {product.usage && (
                  <details className="faq-item group border-b border-espresso/10 py-5">
                    <summary className="flex items-center justify-between gap-4">
                      <span className="font-display text-[1.12rem] font-semibold text-espresso">How to use</span>
                      <span className="faq-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-espresso/15 text-espresso transition-all duration-300">
                        <Plus className="h-4 w-4" aria-hidden />
                      </span>
                    </summary>
                    <p className="pt-3 pr-6 text-sm leading-relaxed text-clay">{product.usage}</p>
                  </details>
                )}
                <div className="flex flex-col gap-2 border-b border-espresso/10 py-5 text-sm text-clay sm:flex-row sm:items-center sm:justify-between">
                  <span>Have a question about this product?</span>
                  <Link href="/contact" className="link-underline font-semibold text-espresso hover:text-saffron">
                    Contact us
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-3 gap-2.5 rounded-2xl border border-gold/25 bg-sand/60 px-4 py-4 text-center">
                {[
                  { icon: Truck, label: "Fast dispatch" },
                  { icon: ShieldCheck, label: "Secure payments" },
                  { icon: ShoppingBag, label: "Sealed packing" },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col items-center gap-1.5 text-[10px] font-semibold tracking-[0.06em] text-clay uppercase">
                    <item.icon className="h-4 w-4 text-saffron" aria-hidden />
                    {item.label}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="border-t border-espresso/8 bg-ivory py-16 md:py-24">
          <div className="container-x">
            <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">You may also like</p>
                <h2 className="display-title mt-3 text-[1.6rem] text-espresso sm:text-[2rem]">
                  Complete your <em className="text-gleam not-italic">puja essentials.</em>
                </h2>
              </div>
              <Link
                href="/shop"
                className="link-underline text-[12px] font-bold tracking-[0.14em] text-espresso uppercase hover:text-saffron"
              >
                View all products
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </Reveal>
            <div className="mt-10 grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7">
              {related.map((item, index) => (
                <Reveal key={item.id} delay={index * 0.08} className="h-full">
                  <ProductCard product={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
