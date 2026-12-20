"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShoppingBag, Star } from "lucide-react";
import { useCart } from "./CartProvider";
import { discountPercent, formatINR } from "@/lib/format";
import { ratingFor } from "@/lib/rating";
import type { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const available = product.inStock && product.stock > 0;
  const off = discountPercent(product.price, product.mrp);
  const { rating, reviews } = ratingFor(product);

  return (
    <article className="group flex h-full flex-col transition-transform duration-500 ease-out hover:-translate-y-1.5">
      <Link
        href={`/product/${product.slug}`}
        aria-label={`View ${product.name}`}
        className="arch relative block aspect-[4/5] overflow-hidden bg-sand shadow-[0_18px_45px_-30px_rgba(43,23,14,0.45)]"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
          className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {product.badge && (
          <span className="absolute top-[27%] left-4 rounded-full border border-white/60 bg-ivory/95 px-3 py-1.5 text-[9.5px] font-bold tracking-[0.16em] text-espresso uppercase shadow-sm backdrop-blur-sm">
            {product.badge}
          </span>
        )}
        {!available && (
          <span className="absolute top-[27%] right-4 rounded-full bg-espresso/90 px-3 py-1.5 text-[9.5px] font-bold tracking-[0.16em] text-cream uppercase">
            Sold out
          </span>
        )}
        <span className="absolute right-4 bottom-4 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-ivory text-espresso opacity-100 shadow-card transition-all duration-300 group-hover:translate-y-0 group-hover:bg-saffron group-hover:text-white sm:opacity-0 sm:group-hover:opacity-100">
          <ArrowUpRight className="h-[18px] w-[18px]" aria-hidden />
        </span>
      </Link>

      <div className="flex flex-1 flex-col px-0.5 pt-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold tracking-[0.18em] text-saffron uppercase">{product.category}</span>
          <span className="text-[10.5px] font-medium tracking-[0.08em] text-clay/80 uppercase">{product.weight}</span>
        </div>
        <Link href={`/product/${product.slug}`} className="mt-2">
          <h3 className="font-display text-[1.65rem] leading-[1.05] font-semibold text-espresso transition-colors duration-300 group-hover:text-saffron">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-clay">{product.tagline}</p>

        <div className="mt-3 flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-md bg-leaf/10 px-1.5 py-0.5 text-[11px] font-bold text-leaf">
            <Star className="h-3 w-3 fill-leaf" aria-hidden />
            {rating.toFixed(1)}
          </span>
          <span className="text-[11px] text-clay/80">({reviews} reviews)</span>
        </div>

        <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className="text-[1.05rem] font-semibold text-espresso tabular-nums">{formatINR(product.price)}</span>
          {off > 0 && (
            <>
              <span className="text-xs text-clay/70 line-through tabular-nums">{formatINR(product.mrp)}</span>
              <span className="text-[10px] font-bold tracking-[0.08em] text-leaf uppercase">{off}% off</span>
            </>
          )}
        </div>

        <div className="mt-auto pt-4">
          <button
            type="button"
            onClick={() => addItem(product)}
            disabled={!available}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-espresso/15 px-4 py-3 text-[11px] font-bold tracking-[0.14em] text-espresso uppercase transition-all duration-300 hover:border-espresso hover:bg-espresso hover:text-cream disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-espresso/15 disabled:hover:bg-transparent disabled:hover:text-espresso"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden />
            {available ? "Add to bag" : "Sold out"}
          </button>
          {available && product.stock <= 5 && (
            <p className="mt-2 text-center text-[10.5px] font-medium tracking-[0.06em] text-maroon">
              Only {product.stock} left in stock
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
