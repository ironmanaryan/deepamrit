"use client";

import { useDeferredValue, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, BadgeCheck, BookOpen, Mail, Phone, Search, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { useCart } from "./CartProvider";
import { formatINR } from "@/lib/format";
import type { Product, Settings } from "@/lib/types";

const NAV: { href: string; label: string; match: string }[] = [
  { href: "/", label: "Home", match: "/" },
  { href: "/shop", label: "Shop All", match: "/shop" },
  { href: "/shop?category=Puja%20Ghee", label: "Pooja Ghee", match: "/shop?category=Puja%20Ghee" },
  { href: "/shop?category=Puja%20Oil", label: "Pooja Ghee & Oils", match: "/shop?category=Puja%20Oil" },
  { href: "/shop?category=Agarbatti", label: "Dhoop & Agarbatti", match: "/shop?category=Agarbatti" },
  { href: "/shop?category=Camphor", label: "Camphor", match: "/shop?category=Camphor" },
  { href: "/shop?category=Wicks", label: "Ghee Wicks", match: "/shop?category=Wicks" },
  { href: "/articles", label: "Our Articles", match: "/articles" },
  { href: "/about", label: "About Us", match: "/about" },
  { href: "/contact", label: "Contact", match: "/contact" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href.includes("?")) return false;
  if (href === "/shop") return pathname === "/shop" || pathname.startsWith("/product");
  return pathname.startsWith(href);
}

export default function SiteHeader({ settings, products }: { settings: Settings; products: Product[] }) {
  const pathname = usePathname();
  const router = useRouter();
  const { count, hydrated, openCart } = useCart();
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const deferredQuery = useDeferredValue(query);

  const phone = settings.contactPhone || "+91 81695 14286";
  const email = settings.contactEmail || "info@deepamrit.com";

  const matches = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    if (!q) return [];
    const terms = q.split(/\s+/);
    return products
      .filter((p) => {
        const haystack = `${p.name} ${p.category} ${p.tagline} ${p.slug}`.toLowerCase();
        return terms.every((term) => haystack.includes(term));
      })
      .slice(0, 6);
  }, [products, deferredQuery]);

  const showSuggestions = searchOpen && query.trim().length > 0;

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <header className="relative z-50">
      {/* Top utility bar */}
      <div className="bg-maroon text-cream">
        <div className="container-x flex items-center gap-x-6 overflow-x-auto py-2 text-[11px] font-medium tracking-[0.02em] whitespace-nowrap">
          <span className="inline-flex items-center gap-1.5">
            <Truck className="h-3.5 w-3.5 shrink-0 text-butter" aria-hidden />
            Cash on Delivery across India
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-butter" aria-hidden />
            100% Authentic &amp; Satvik Products
          </span>
          <span className="hidden items-center gap-1.5 sm:inline-flex">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-butter" aria-hidden />
            Secure UPI &amp; COD Payments
          </span>
          <span className="hidden items-center gap-1.5 md:inline-flex">
            <Phone className="h-3.5 w-3.5 shrink-0 text-butter" aria-hidden />
            Customer Support: {phone}
          </span>
          <span className="hidden items-center gap-1.5 lg:inline-flex">
            <Mail className="h-3.5 w-3.5 shrink-0 text-butter" aria-hidden />
            {email}
          </span>
        </div>
      </div>

      {/* Logo + search + cart */}
      <div className="border-b border-gold/20 bg-cream">
        <div className="container-x flex flex-wrap items-center gap-x-5 gap-y-3 py-3.5">
          <Link href="/" aria-label="Deepamrit home" className="logo-shine shrink-0">
            <Image
              src="/images/logo.png"
              alt="Deepamrit Pooja Essentials"
              width={307}
              height={132}
              priority
              className="h-11 w-auto sm:h-12"
            />
          </Link>

          <form onSubmit={submitSearch} role="search" className="relative order-3 w-full md:order-2 md:flex-1">
            <div className="flex items-center gap-1 rounded-full border border-gold/35 bg-ivory p-1 pl-4 shadow-[0_8px_22px_-18px_rgba(43,23,14,0.5)] transition-colors focus-within:border-maroon/60">
              <input
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setSearchOpen(true);
                }}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => setSearchOpen(false)}
                placeholder="Search for Camphor, Agarbatti, Dhoop Sticks, Pooja Ghee..."
                aria-label="Search products"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="search"
                aria-expanded={showSuggestions}
                aria-controls="header-search-results"
                className="min-w-0 flex-1 bg-transparent py-2 text-[16px] text-espresso outline-none placeholder:text-clay/70 sm:text-[13px]"
              />
              <button
                type="submit"
                aria-label="Search"
                className="flex h-9 w-11 shrink-0 items-center justify-center rounded-full bg-maroon text-cream transition-colors hover:bg-espresso"
              >
                <Search className="h-4 w-4" aria-hidden />
              </button>
            </div>

            {showSuggestions && (
              <div
                id="header-search-results"
                className="absolute inset-x-0 top-[calc(100%+0.4rem)] z-[80] overflow-hidden rounded-2xl border border-gold/35 bg-ivory shadow-soft"
              >
                {matches.length > 0 ? (
                  <>
                    <ul className="max-h-[60vh] divide-y divide-espresso/8 overflow-y-auto">
                      {matches.map((product) => (
                        <li key={product.id}>
                          <Link
                            href={`/product/${product.slug}`}
                            onMouseDown={(event) => event.preventDefault()}
                            onClick={() => {
                              setQuery("");
                              setSearchOpen(false);
                            }}
                            className="flex items-center gap-3 px-3 py-2.5 transition-colors hover:bg-cream"
                          >
                            <span className="relative h-12 w-10 shrink-0 overflow-hidden rounded-lg bg-sand">
                              <Image src={product.image} alt="" fill sizes="40px" className="object-cover" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate font-display text-[13px] font-semibold text-espresso">
                                {product.name}
                              </span>
                              <span className="block truncate text-[10.5px] text-clay">
                                {product.category} · {product.weight}
                              </span>
                            </span>
                            <span className="shrink-0 text-[12.5px] font-bold text-espresso tabular-nums">
                              {formatINR(product.price)}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="submit"
                      onMouseDown={(event) => event.preventDefault()}
                      className="flex w-full items-center justify-between border-t border-espresso/8 bg-cream/70 px-4 py-2.5 text-[10.5px] font-bold tracking-[0.1em] text-maroon uppercase transition-colors hover:bg-cream"
                    >
                      See all results
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </button>
                  </>
                ) : (
                  <p className="px-4 py-3 text-[12.5px] text-clay">
                    No products found for “{query.trim()}”.
                  </p>
                )}
              </div>
            )}
          </form>

          <div className="order-2 ml-auto flex items-center gap-2 md:order-3">
            <Link
              href="/story"
              aria-current={pathname.startsWith("/story") ? "page" : undefined}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2.5 text-[12.5px] font-semibold transition-colors sm:px-4 ${
                pathname.startsWith("/story")
                  ? "border-maroon bg-maroon text-cream"
                  : "border-gold/35 bg-ivory text-espresso hover:border-maroon hover:bg-maroon hover:text-cream"
              }`}
            >
              <BookOpen className="h-4 w-4" aria-hidden />
              Our Story
            </Link>
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open cart${hydrated && count > 0 ? `, ${count} item${count > 1 ? "s" : ""}` : ""}`}
              className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-ivory px-3 py-2.5 text-[12.5px] font-semibold text-espresso transition-colors hover:border-maroon hover:bg-maroon hover:text-cream sm:px-4"
            >
              <span className="relative">
                <ShoppingBag className="h-[18px] w-[18px]" aria-hidden />
                {hydrated && count > 0 && (
                  <span className="absolute -top-2 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-saffron px-1 text-[9px] font-bold text-white">
                    {count > 99 ? "99+" : count}
                  </span>
                )}
              </span>
              Cart
            </button>
          </div>
        </div>
      </div>

      {/* Maroon nav bar */}
      <nav aria-label="Main" className="bg-maroon text-cream">
        <div className="container-x flex items-center gap-1 overflow-x-auto text-[12px] font-medium tracking-[0.04em] whitespace-nowrap sm:gap-2 sm:text-[12.5px]">
          {NAV.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative shrink-0 px-2.5 py-3 transition-colors sm:px-3 ${
                  active ? "text-butter" : "text-cream/85 hover:text-butter"
                }`}
              >
                {link.label}
                {active && <span className="absolute inset-x-2.5 bottom-0 h-[2px] rounded-full bg-butter sm:inset-x-3" />}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
