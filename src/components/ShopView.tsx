"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "./ProductCard";
import type { Product } from "@/lib/types";

type SortKey = "featured" | "price-asc" | "price-desc" | "name";

type ShopViewProps = {
  products: Product[];
  initialCategory?: string;
  initialSearch?: string;
};

export default function ShopView({ products, initialCategory, initialSearch }: ShopViewProps) {
  const categories = useMemo(() => {
    const seen: string[] = [];
    for (const p of products) if (!seen.includes(p.category)) seen.push(p.category);
    return seen;
  }, [products]);

  const startCategory = initialCategory && categories.includes(initialCategory) ? initialCategory : "All";

  const [search, setSearch] = useState(initialSearch ?? "");
  const [category, setCategory] = useState(startCategory);
  const [sort, setSort] = useState<SortKey>("featured");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });

    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "featured") {
      sorted.sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        const aAvailable = a.inStock && a.stock > 0 ? 1 : 0;
        const bAvailable = b.inStock && b.stock > 0 ? 1 : 0;
        return bAvailable - aAvailable;
      });
    }
    return sorted;
  }, [products, search, category, sort]);

  const hasFilters = search.trim() !== "" || category !== "All";
  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setSort("featured");
  };

  return (
    <>
      {/* Page intro */}
      <section className="relative overflow-hidden border-b border-espresso/8 bg-ivory py-12 md:py-20">
        <div className="pointer-events-none absolute -top-28 -right-20 h-[26rem] w-[26rem] opacity-35">
          <div className="mandala absolute inset-0" />
        </div>
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-saffron/10 blur-3xl" />
        <div className="container-x relative">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] font-medium tracking-[0.08em] text-clay uppercase">
            <Link href="/" className="transition-colors hover:text-saffron">
              Home
            </Link>
            <span className="text-clay/40">/</span>
            <span className="text-espresso">Shop</span>
          </nav>
          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="eyebrow">Shop puja essentials</p>
              <h1 className="display-title mt-3 text-[1.8rem] text-espresso sm:text-[2.1rem] lg:text-[2.4rem]">
                Pure essentials for your <em className="text-gleam not-italic">daily puja.</em>
              </h1>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-clay md:pb-1 md:text-right">
              Pure Pooja Ghee, Til Oil, Cow Ghee Wicks, Bhimseni Camphor and premium Agarbatti — the essentials that
              belong in every puja room.
            </p>
          </div>
        </div>
      </section>

      {/* Catalogue */}
      <section className="bg-cream py-10 md:py-14">
        <div className="container-x">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-xs">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-clay" aria-hidden />
              <label htmlFor="shop-search" className="sr-only">
                Search products
              </label>
              <input
                id="shop-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search ghee, wicks, camphor…"
                className="field !rounded-full !py-3 !pr-10 !pl-11 text-sm"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3.5 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-clay transition-colors hover:bg-sand hover:text-espresso"
                >
                  <X className="h-3.5 w-3.5" aria-hidden />
                </button>
              )}
            </div>

            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:justify-center">
              {["All", ...categories].map((item) => {
                const active = category === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCategory(item)}
                    aria-pressed={active}
                    className={`shrink-0 rounded-full border px-4 py-2.5 text-[11px] font-semibold tracking-[0.08em] uppercase transition-all duration-300 ${
                      active
                        ? "border-espresso bg-espresso text-cream shadow-sm"
                        : "border-espresso/12 bg-ivory/60 text-clay hover:border-espresso/35 hover:text-espresso"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5">
              <SlidersHorizontal className="h-4 w-4 shrink-0 text-clay" aria-hidden />
              <label htmlFor="shop-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="shop-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value as SortKey)}
                className="field !w-auto !rounded-full !bg-ivory/60 !py-2.5 text-xs"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 border-t border-espresso/8 pt-5">
            <p className="text-xs font-medium tracking-[0.06em] text-clay">
              Showing <span className="font-semibold text-espresso">{filtered.length}</span> of{" "}
              <span className="font-semibold text-espresso">{products.length}</span>{" "}
              {products.length === 1 ? "essential" : "essentials"}
              {category !== "All" && (
                <>
                  {" "}
                  in <span className="font-semibold text-espresso">{category}</span>
                </>
              )}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-[11px] font-semibold tracking-[0.1em] text-saffron uppercase underline-offset-4 transition-colors hover:text-espresso hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>

          {filtered.length > 0 ? (
            <div className="mt-9 grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-10 flex flex-col items-center rounded-[2rem] border border-dashed border-espresso/15 bg-ivory px-6 py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sand">
                <Search className="h-6 w-6 text-saffron" aria-hidden />
              </div>
              <h2 className="mt-4 font-display text-2xl text-espresso">No products found.</h2>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-clay">
                Try another name, or clear the filters to see everything.
              </p>
              <button type="button" onClick={clearFilters} className="btn btn-primary btn-sm mt-6">
                Clear filters
              </button>
            </div>
          )}

          <div className="mt-16 flex flex-col items-center justify-between gap-4 rounded-[1.75rem] border border-gold/25 bg-ivory px-6 py-7 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="font-display text-2xl leading-tight text-espresso">Shopping here for the first time?</h2>
              <p className="mt-1 text-sm text-clay">Start with Pure Pooja Ghee 1 L, or message us and we will help you choose.</p>
            </div>
            <Link href="/contact" className="btn btn-outline btn-sm shrink-0">
              Message us
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
