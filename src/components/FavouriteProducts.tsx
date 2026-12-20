"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, ShoppingBag, Star, Truck } from "lucide-react";
import { useCart } from "./CartProvider";
import Reveal from "./Reveal";
import { discountPercent, formatINR } from "@/lib/format";
import { ratingFor } from "@/lib/rating";
import type { Product } from "@/lib/types";

type FavouriteProductsProps = {
  products: Product[];
  freeShippingAbove: number;
  interval?: number;
};

type Tab = {
  key: string;
  label: string;
  items: Product[];
};

function isNewArrival(product: Product) {
  return product.badge.trim().toLowerCase() === "new" || /agarbatti|cow-ghee-wicks/i.test(product.slug);
}

function isCombo(product: Product) {
  return /pack of|combo|set/i.test(product.name);
}

export default function FavouriteProducts({ products, freeShippingAbove, interval = 3500 }: FavouriteProductsProps) {
  const tabs = useMemo<Tab[]>(() => {
    const categories = Array.from(new Set(products.map((p) => p.category)));
    const list: Tab[] = [
      { key: "new", label: "New Arrival", items: products.filter(isNewArrival) },
      { key: "combo", label: "Combos", items: products.filter(isCombo) },
      { key: "all", label: "All", items: products },
      ...categories.map((category) => ({
        key: `cat:${category}`,
        label: category,
        items: products.filter((p) => p.category === category),
      })),
    ];
    return list.filter((tab) => tab.items.length > 0);
  }, [products]);

  const [activeKey, setActiveKey] = useState(tabs[0]?.key ?? "");
  const [perView, setPerView] = useState(1);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const sm = window.matchMedia("(min-width: 640px)");
    const lg = window.matchMedia("(min-width: 1024px)");
    const update = () => setPerView(lg.matches ? 4 : sm.matches ? 2 : 1);
    update();
    sm.addEventListener("change", update);
    lg.addEventListener("change", update);
    return () => {
      sm.removeEventListener("change", update);
      lg.removeEventListener("change", update);
    };
  }, []);

  const activeTab = tabs.find((tab) => tab.key === activeKey) ?? tabs[0];
  const items = activeTab?.items ?? [];
  const maxIndex = Math.max(0, items.length - perView);
  const safeIndex = Math.min(index, maxIndex);

  useEffect(() => {
    setIndex(0);
  }, [activeKey, perView]);

  useEffect(() => {
    if (paused || maxIndex === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i >= maxIndex ? 0 : i + 1)), interval);
    return () => window.clearInterval(id);
  }, [paused, maxIndex, interval, activeKey, perView]);

  if (!activeTab || items.length === 0) return null;

  const go = (to: number) => setIndex(Math.min(Math.max(to, 0), maxIndex));

  return (
    <section id="collection" className="section-pad relative overflow-hidden bg-cream">
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-saffron/8 blur-3xl" />
      <div className="container-x relative">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Devotees&apos; favourite</p>
            <h2 className="display-title mt-3 text-[1.65rem] text-espresso sm:text-[2rem] lg:text-[2.3rem]">
              Loved in daily pujas, <em className="text-gleam not-italic">chosen daily.</em>
            </h2>
          </div>
          <Link
            href="/shop"
            className="link-underline text-[11.5px] font-bold tracking-[0.14em] text-espresso uppercase hover:text-saffron"
          >
            View all products
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </Reveal>

        {/* Category tabs */}
        <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Product categories">
          {tabs.map((tab) => {
            const active = tab.key === activeTab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveKey(tab.key)}
                className={`rounded-lg border px-4 py-2 text-[11px] font-bold tracking-[0.12em] uppercase transition-all duration-300 ${
                  active
                    ? "border-espresso bg-espresso text-cream shadow-card"
                    : "border-espresso/20 bg-ivory text-espresso hover:border-saffron hover:text-saffron"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Auto-sliding product cards */}
        <div
          className="mt-7 select-none"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={(event) => {
            touchX.current = event.touches[0].clientX;
          }}
          onTouchEnd={(event) => {
            if (touchX.current === null) return;
            const dx = event.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) go(safeIndex + (dx < 0 ? 1 : -1));
            touchX.current = null;
          }}
        >
          <div className="-mx-2 overflow-hidden sm:-mx-2.5">
            <div
              className="flex items-stretch transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${safeIndex * (100 / perView)}%)` }}
            >
              {items.map((product) => (
                <div key={product.id} className="shrink-0 px-2 sm:px-2.5" style={{ width: `${100 / perView}%` }}>
                  <FavouriteCard product={product} />
                </div>
              ))}
            </div>
          </div>

          {maxIndex > 0 && (
            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => go(safeIndex - 1)}
                disabled={safeIndex === 0}
                aria-label="Previous products"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-espresso/15 bg-ivory text-espresso transition-all duration-300 hover:border-saffron hover:bg-saffron hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-espresso/15 disabled:hover:bg-ivory disabled:hover:text-espresso"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden />
              </button>
              <div className="flex max-w-[60vw] items-center gap-1.5 overflow-hidden">
                {Array.from({ length: maxIndex + 1 }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Go to product slide ${i + 1}`}
                    aria-current={i === safeIndex ? "true" : undefined}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === safeIndex ? "w-6 bg-espresso" : "w-1.5 bg-espresso/20 hover:bg-espresso/45"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => go(safeIndex + 1)}
                disabled={safeIndex === maxIndex}
                aria-label="Next products"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-espresso/15 bg-ivory text-espresso transition-all duration-300 hover:border-saffron hover:bg-saffron hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-espresso/15 disabled:hover:bg-ivory disabled:hover:text-espresso"
              >
                <ChevronRight className="h-4 w-4" aria-hidden />
              </button>
            </div>
          )}
        </div>

        <Reveal className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[10.5px] font-semibold tracking-[0.16em] text-clay uppercase">
          <span className="inline-flex items-center gap-2">
            <Truck className="h-4 w-4 text-saffron" aria-hidden />
            Free shipping above {formatINR(freeShippingAbove)}
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-gold sm:block" />
          <span className="inline-flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-saffron" aria-hidden />
            Cash on Delivery &amp; UPI
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-gold sm:block" />
          <span>Well-sealed packing</span>
        </Reveal>
      </div>
    </section>
  );
}

function FavouriteCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const available = product.inStock && product.stock > 0;
  const off = discountPercent(product.price, product.mrp);
  const { rating, reviews } = ratingFor(product);
  const fresh = isNewArrival(product);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-gold/25 bg-ivory shadow-[0_14px_36px_-28px_rgba(43,23,14,0.4)] transition-all duration-500 hover:-translate-y-1 hover:border-gold/55 hover:shadow-card">
      <Link
        href={`/product/${product.slug}`}
        aria-label={`View ${product.name}`}
        className="relative block aspect-[4/5] overflow-hidden bg-sand"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {fresh && (
          <span className="absolute top-3 left-3 rounded-md bg-espresso/85 px-2.5 py-1 text-[9px] font-bold tracking-[0.16em] text-cream uppercase backdrop-blur-sm">
            New
          </span>
        )}
        {!available && (
          <span className="absolute top-3 right-3 rounded-md bg-espresso/90 px-2.5 py-1 text-[9px] font-bold tracking-[0.16em] text-cream uppercase">
            Sold out
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <span className="text-[9.5px] font-bold tracking-[0.18em] text-saffron uppercase">{product.category}</span>
        <Link href={`/product/${product.slug}`} className="mt-1.5">
          <h3 className="line-clamp-2 font-display text-[1.02rem] leading-tight text-espresso transition-colors duration-300 group-hover:text-saffron">
            {product.name}
          </h3>
        </Link>
        <span className="mt-1 text-[11px] text-clay">{product.weight}</span>

        <div className="mt-2.5 flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-md bg-leaf/10 px-1.5 py-0.5 text-[11px] font-bold text-leaf">
            <Star className="h-3 w-3 fill-leaf" aria-hidden />
            {rating.toFixed(1)}
          </span>
          <span className="text-[11px] text-clay/80">({reviews} reviews)</span>
        </div>

        <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="text-[1.02rem] font-semibold text-espresso tabular-nums">{formatINR(product.price)}</span>
          {off > 0 && (
            <>
              <span className="text-[11px] text-clay/70 line-through tabular-nums">{formatINR(product.mrp)}</span>
              <span className="text-[10px] font-bold tracking-[0.06em] text-leaf uppercase">{off}% off</span>
            </>
          )}
        </div>

        <div className="mt-auto pt-3.5">
          <button
            type="button"
            onClick={() => addItem(product)}
            disabled={!available}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-butter px-4 py-2.5 text-[11px] font-bold tracking-[0.14em] text-espresso uppercase transition-all duration-300 hover:bg-saffron hover:text-white disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-butter disabled:hover:text-espresso"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden />
            {available ? "Add" : "Sold out"}
          </button>
        </div>
      </div>
    </article>
  );
}
