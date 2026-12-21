"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type BannerSlide = {
  image: string;
  alt: string;
  href: string;
};

type BannerSliderProps = {
  slides: BannerSlide[];
  interval?: number;
};

export default function BannerSlider({ slides, interval = 4500 }: BannerSliderProps) {
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (to: number) => setIndex(((to % count) + count) % count),
    [count],
  );

  useEffect(() => {
    if (paused || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), interval);
    return () => window.clearInterval(id);
  }, [paused, count, interval]);

  if (count === 0) return null;

  return (
    <section aria-label="Featured collections" className="relative bg-cream pt-8 md:pt-10">
      <div className="container-x">
        <div
          className="group relative mx-auto w-full overflow-hidden rounded-[1.1rem] border border-gold/30 bg-sand shadow-soft sm:rounded-[1.5rem]"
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
            if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
            touchX.current = null;
          }}
        >
          <div className="relative aspect-[2/1] w-full overflow-hidden sm:aspect-[3/1] lg:aspect-[4/1]">
            <div
              className="flex h-full w-full transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {slides.map((slide, i) => (
                <Link
                  key={slide.image}
                  href={slide.href}
                  aria-label={slide.alt}
                  tabIndex={i === index ? 0 : -1}
                  aria-hidden={i !== index}
                  className="relative block h-full w-full shrink-0"
                >
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    priority={i === 0}
                    sizes="(max-width: 1280px) 100vw, 1216px"
                    className="object-cover"
                  />
                </Link>
              ))}
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-espresso/40 via-espresso/5 to-transparent" />

          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous slide"
            className="absolute top-1/2 left-2.5 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-espresso/45 text-cream backdrop-blur-md transition-colors duration-300 hover:bg-saffron hover:text-white sm:left-5 sm:h-11 sm:w-11"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next slide"
            className="absolute top-1/2 right-2.5 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-espresso/45 text-cream backdrop-blur-md transition-colors duration-300 hover:bg-saffron hover:text-white sm:right-5 sm:h-11 sm:w-11"
          >
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>

          <div className="absolute inset-x-0 bottom-3.5 z-10 flex items-center justify-center gap-2 sm:bottom-5">
            {slides.map((slide, i) => (
              <button
                key={slide.image}
                type="button"
                onClick={() => go(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? "w-7 bg-butter" : "w-2 bg-white/55 hover:bg-white/85"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
