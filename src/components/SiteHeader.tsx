"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, ShoppingBag, Sparkles, X } from "lucide-react";
import { useCart } from "./CartProvider";
import type { Product, Settings } from "@/lib/types";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href === "/shop") return pathname.startsWith("/shop") || pathname.startsWith("/product");
  return pathname.startsWith(href);
}

export default function SiteHeader({ settings, products }: { settings: Settings; products: Product[] }) {
  const pathname = usePathname();
  const { count, hydrated, openCart, closeCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const announceItems = [
    ...products.map((product) => product.name),
    ...(settings.announcements.length > 0
      ? settings.announcements
      : ["Free delivery above ₹499 · Cash on Delivery & UPI across India"]),
  ];

  const marqueeGroup = (ariaHidden: boolean) => (
    <div className="marquee-group" aria-hidden={ariaHidden || undefined}>
      {announceItems.map((item, index) => (
        <span key={`${item}-${index}`} className="flex items-center gap-3 px-3.5">
          <Sparkles className="h-3 w-3 shrink-0 text-gold" aria-hidden />
          <span className="whitespace-nowrap text-[10px] font-medium tracking-[0.14em] text-cream/90 uppercase sm:text-[10.5px]">
            {item}
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <header className="sticky top-0 z-50">
      {/* Scrolling announcement line with products */}
      <div className="marquee border-b border-white/5 bg-espresso py-2 text-cream/90 [--marquee-duration:32s]">
        <div className="marquee-track">
          {marqueeGroup(false)}
          {marqueeGroup(true)}
        </div>
      </div>

      {/* Main navigation */}
      <div
        className={`relative transition-all duration-500 ${
          scrolled
            ? "border-b border-espresso/8 bg-cream/95 shadow-[0_10px_40px_-24px_rgba(43,23,14,0.35)] backdrop-blur-xl"
            : "border-b border-transparent bg-cream/85 backdrop-blur-md"
        }`}
      >
        <div
          className={`container-x flex items-center justify-between transition-all duration-500 ${
            scrolled ? "h-[58px]" : "h-[68px]"
          }`}
        >
          <Link href="/" aria-label="Deepamrit home" className="logo-shine shrink-0">
            <Image
              src="/images/logo.png"
              alt="Deepamrit"
              width={307}
              height={132}
              priority
              className={`w-auto transition-all duration-500 ${scrolled ? "h-8 sm:h-9" : "h-9 sm:h-10"}`}
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex xl:gap-10">
            {NAV.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 text-[12.5px] font-medium tracking-[0.06em] transition-colors ${
                    active ? "text-espresso" : "text-clay hover:text-espresso"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-saffron" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/shop"
              className="group mr-1 hidden items-center gap-1.5 text-[12.5px] font-semibold tracking-[0.04em] text-espresso transition-colors hover:text-saffron md:inline-flex"
            >
              Shop all
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </Link>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openCart();
              }}
              aria-label={`Open shopping bag${hydrated && count > 0 ? `, ${count} item${count > 1 ? "s" : ""}` : ""}`}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-espresso/12 bg-ivory/60 text-espresso transition-all duration-300 hover:border-espresso hover:bg-espresso hover:text-cream"
            >
              <ShoppingBag className="h-[17px] w-[17px]" aria-hidden />
              {hydrated && count > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-saffron px-1 text-[10px] font-bold text-white shadow-sm">
                  {count > 99 ? "99+" : count}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                closeCart();
                setMenuOpen(true);
              }}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-espresso/12 bg-ivory/60 text-espresso transition-all duration-300 hover:border-espresso hover:bg-espresso hover:text-cream lg:hidden"
            >
              <Menu className="h-[18px] w-[18px]" aria-hidden />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[80] flex flex-col bg-cream lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-saffron/12 blur-3xl" />
            <div className="container-x relative flex h-[68px] shrink-0 items-center justify-between">
              <Link href="/" onClick={() => setMenuOpen(false)} aria-label="Deepamrit home" className="logo-shine">
                <Image src="/images/logo.png" alt="Deepamrit" width={307} height={132} className="h-9 w-auto" />
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-espresso/12 text-espresso"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <nav className="container-x relative flex flex-1 flex-col justify-center gap-1 pb-10" aria-label="Mobile">
              {NAV.map((link, index) => {
                const active = isActive(pathname, link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={reduceMotion ? false : { opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 + index * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`group flex items-center justify-between border-b border-espresso/8 py-4 font-display text-[1.5rem] leading-none font-semibold transition-colors ${
                        active ? "text-saffron" : "text-espresso"
                      }`}
                    >
                      {link.label}
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-espresso/12 transition-colors group-hover:border-saffron group-hover:text-saffron">
                        <ArrowUpRight className="h-4 w-4" aria-hidden />
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.36, duration: 0.4 }}
                className="mt-8 flex flex-col gap-4"
              >
                <Link href="/shop" onClick={() => setMenuOpen(false)} className="btn btn-primary w-full">
                  Explore the collection
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
                <p className="text-center text-xs tracking-[0.14em] text-clay uppercase">
                  Pure • Authentic • Fast delivery
                </p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
