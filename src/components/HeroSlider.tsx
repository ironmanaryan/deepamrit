"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const SLIDES = [
  {
    image: "/images/banners/slide-1.webp",
    href: "/shop?category=Agarbatti",
    alt: "Divine Dhoop Cones — Loban Temple Peace by Deepamrit",
  },
  {
    image: "/images/banners/slide-2.webp",
    href: "/shop?category=Wicks",
    alt: "100 Ghee Wicks — A Brighter Tomorrow by Deepamrit",
  },
  {
    image: "/images/banners/slide-3.webp",
    href: "/shop?category=Camphor",
    alt: "Pure Camphor — Sacred Aarti Aroma by Deepamrit",
  },
  {
    image: "/images/banners/slide-4.webp",
    href: "/shop?category=Agarbatti",
    alt: "Festival Puja Thali — Chandan Dhoop Stick, 100% Pure & Natural",
  },
  {
    image: "/images/banners/slide-5.webp",
    href: "/shop?category=Agarbatti",
    alt: "Sacred Fragrance — Loban & Chandan Collection by Deepamrit",
  },
  {
    image: "/images/banners/slide-6.webp",
    href: "/shop?category=Puja%20Oil",
    alt: "Divine Light & Aroma — Pooja Til Oil by Deepamrit",
  },
  {
    image: "/images/banners/slide-7.webp",
    href: "/shop?category=Puja%20Ghee",
    alt: "Shubh Pooja Essentials — Pure Pooja Ghee by Deepamrit",
  },
];

const AUTOPLAY_MS = 4500;

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = SLIDES.length;

  const goTo = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % count), AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, count, index]);

  const onTouchStart = (event: React.TouchEvent) => {
    touchX.current = event.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (event: React.TouchEvent) => {
    if (touchX.current === null) return;
    const delta = (event.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
    touchX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) next();
    else prev();
  };

  return (
    <section
      aria-label="Featured collections"
      aria-roledescription="carousel"
      className="relative overflow-hidden border-b border-gold/25 bg-maroon"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div
        className="flex transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {SLIDES.map((slide, i) => (
          <Link
            key={slide.image}
            href={slide.href}
            aria-label={slide.alt}
            aria-hidden={i !== index}
            tabIndex={i === index ? 0 : -1}
            className="relative block aspect-[4/1] w-full shrink-0"
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
            />
          </Link>
        ))}
      </div>

      {/* Arrows */}
      <button
        type="button"
        onClick={prev}
        aria-label="Previous slide"
        className="absolute top-1/2 left-2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-butter/40 bg-espresso/55 text-cream backdrop-blur-sm transition-colors hover:bg-maroon sm:left-4 sm:h-10 sm:w-10"
      >
        <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next slide"
        className="absolute top-1/2 right-2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-butter/40 bg-espresso/55 text-cream backdrop-blur-sm transition-colors hover:bg-maroon sm:right-4 sm:h-10 sm:w-10"
      >
        <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden />
      </button>

      {/* Dots */}
      <div className="absolute inset-x-0 bottom-2 z-10 flex items-center justify-center gap-1.5 sm:bottom-3 sm:gap-2">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.image}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index ? "true" : undefined}
            className={`h-1.5 rounded-full transition-all duration-300 sm:h-2 ${
              i === index ? "w-5 bg-butter sm:w-6" : "w-1.5 bg-cream/55 hover:bg-cream sm:w-2"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
