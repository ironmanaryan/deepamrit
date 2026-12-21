"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Check,
  Flame,
  PackageCheck,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";
import BannerSlider from "./BannerSlider";
import FavouriteProducts from "./FavouriteProducts";
import Reveal from "./Reveal";
import TrustBadges from "./TrustBadges";
import type { Product, Settings } from "@/lib/types";

type HomeViewProps = {
  products: Product[];
  settings: Settings;
};

const BENEFITS = [
  { icon: Truck, title: "Fast delivery", text: "Dispatched in 1–2 working days" },
  { icon: Banknote, title: "COD & UPI", text: "Pay at your door or scan to pay" },
  { icon: PackageCheck, title: "Safe packing", text: "Leak-proof, tightly sealed" },
  { icon: Sparkles, title: "Puja, all sorted", text: "Ghee, wicks, camphor & agarbatti" },
];

const RITUAL = [
  {
    image: "/images/ritual/ritual-1.webp",
    alt: "Decorative golden diya with a glowing flame",
    step: "01",
    title: "Light the diya",
    text: "Place a Cow Ghee Wick in a clean diya and fill it with a little Pure Pooja Ghee or Pooja Til Oil. A steady flame is all it takes.",
  },
  {
    image: "/images/ritual/ritual-2.webp",
    alt: "Golden incense holder with lit agarbatti sticks and a dhoop burner",
    step: "02",
    title: "Offer agarbatti",
    text: "Light one premium agarbatti stick — rose, mogra, lavender, sandalwood or loban — and let the soft fragrance settle the room before you sit down to pray.",
  },
  {
    image: "/images/ritual/ritual-3.webp",
    alt: "Golden kalash with coconut, mango leaves and flowers",
    step: "03",
    title: "Do the aarti",
    text: "Circle the thali while the camphor glows in the plate. The clean, fresh scent stays gently in the air.",
  },
  {
    image: "/images/ritual/ritual-4.webp",
    alt: "Radha Krishna in a calm prayer pose",
    step: "04",
    title: "Close with a prayer",
    text: "Fold your hands, take a quiet breath and begin your day — or end it — on a calm note.",
  },
];

const COLLECTION_TAGS = [
  "Pooja Ghee",
  "Pooja Til Oil",
  "Bhimseni Camphor",
  "Agarbatti",
  "Dhoop Sticks",
  "Dhoop Cones",
  "Ghee Wicks",
];

const COLLECTION_POINTS = ["100% Pure & Natural", "Long-Lasting Fragrance", "Handcrafted Quality"];

const FAQS = [
  {
    q: "Is Pooja Til Oil meant for cooking?",
    a: "No. Pooja Til Oil is only for diyas and puja. It must not be used for cooking.",
  },
  {
    q: "How should I store the products?",
    a: "Keep ghee and til oil in a cool, dry place away from sunlight. Store camphor and agarbatti in their sealed jar or pouch, away from heat and fire.",
  },
  {
    q: "How long does delivery take?",
    a: "Orders are dispatched in 1–2 working days. Delivery takes 3–7 days depending on your PIN code.",
  },
  {
    q: "What payment options are available?",
    a: "You can pay with Cash on Delivery or UPI. For UPI, scan the QR code shown at checkout.",
  },
  {
    q: "Do you take bulk or festival orders?",
    a: "Yes. For functions, gifting or bulk orders, message us on WhatsApp or through the contact page. We reply quickly.",
  },
];

const BANNER_SLIDES = [
  {
    image: "/images/banners/slide-1.webp",
    alt: "Shubh Pooja Essentials — Pure Pooja Ghee for pure devotion everyday",
    href: "/shop?category=Puja%20Ghee",
  },
  {
    image: "/images/banners/slide-2.webp",
    alt: "Divine Light & Aroma — Pooja Til Oil for sacred puja samagri",
    href: "/shop?category=Puja%20Oil",
  },
  {
    image: "/images/banners/slide-3.webp",
    alt: "Pure Camphor — Bhimseni Camphor for sacred aarti aroma",
    href: "/shop?category=Camphor",
  },
  {
    image: "/images/banners/slide-4.webp",
    alt: "Festival Puja Thali — 100% pure and natural puja essentials",
    href: "/shop",
  },
  {
    image: "/images/banners/slide-5.webp",
    alt: "Sacred Fragrance — Loban and Chandan agarbatti collection",
    href: "/shop?category=Agarbatti",
  },
  {
    image: "/images/banners/slide-6.webp",
    alt: "Divine Dhoop Cones — Loban temple peace dhoop cones",
    href: "/shop?category=Agarbatti",
  },
  {
    image: "/images/banners/slide-7.webp",
    alt: "100 Cow Ghee Wicks — a brighter tomorrow",
    href: "/shop?category=Wicks",
  },
];

export default function HomeView({ products, settings }: HomeViewProps) {
  const reduce = useReducedMotion();

  const categories = Array.from(new Map(products.map((p) => [p.category, p])).values());

  const fadeUp = {
    hidden: { opacity: 0, y: 26 },
    show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" as const } },
  };

  return (
    <>
      {/* ---------------------------------------------------------------- */}
      {/* Hero                                                             */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_75%_at_86%_18%,rgba(240,138,36,0.18),transparent_64%),radial-gradient(45%_55%_at_4%_92%,rgba(196,154,82,0.18),transparent_70%)]" />
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage: "radial-gradient(rgba(43,23,14,0.14) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage: "linear-gradient(to bottom, transparent, black 25%, transparent 88%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent, black 25%, transparent 88%)",
          }}
        />

        <div className="container-x relative grid items-center gap-12 pt-8 pb-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-8 lg:pt-12 lg:pb-16">
          {/* Copy */}
          <motion.div
            initial={reduce ? false : "hidden"}
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } } }}
            className="relative z-10 text-center lg:text-left"
          >
            <motion.div variants={fadeUp} className="flex justify-center lg:justify-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-saffron/20 bg-ivory/85 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.2em] text-saffron uppercase shadow-sm backdrop-blur-sm">
                <Flame className="h-3.5 w-3.5" aria-hidden />
                {settings.heroEyebrow}
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="display-title mt-5 text-[2rem] leading-[1.08] text-espresso sm:text-[2.55rem] lg:text-[2.8rem] xl:text-[3.1rem]"
            >
              {settings.heroTitle}{" "}
              <span className="text-gleam relative inline-block">
                {settings.heroHighlight}
                <svg
                  className="absolute -bottom-1.5 left-0 h-2.5 w-full text-gold/70"
                  viewBox="0 0 300 12"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path
                    d="M2 8 C60 2, 120 12, 180 6 S260 2, 298 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mx-auto mt-5 max-w-lg text-[14px] leading-relaxed text-clay sm:text-[14.5px] lg:mx-0"
            >
              {settings.heroText}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link href="/shop" className="btn btn-primary shine shadow-glow">
                Shop all products
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/about" className="btn btn-outline">
                Our story
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-[11.5px] font-medium text-clay lg:justify-start"
            >
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-saffron" aria-hidden />
                100% pure
              </span>
              <span className="inline-flex items-center gap-2">
                <Banknote className="h-4 w-4 text-saffron" aria-hidden />
                COD &amp; UPI
              </span>
              <span className="inline-flex items-center gap-2">
                <Truck className="h-4 w-4 text-saffron" aria-hidden />
                Delivery across India
              </span>
            </motion.div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[300px] sm:max-w-[370px] lg:max-w-[420px]"
          >
            <div className="pointer-events-none absolute top-1/2 left-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(240,138,36,0.3),rgba(240,138,36,0)_65%)] blur-2xl" />
            <div className="pointer-events-none absolute top-1/2 left-1/2 h-[104%] w-[104%] -translate-x-1/2 -translate-y-1/2">
              <div className="mandala absolute inset-0" />
            </div>

            {/* Full product collection (background removed) */}
            <div className="relative z-10">
              <Image
                src="/images/hero-collection.webp"
                alt="Deepamrit pooja essentials — Pooja Ghee, Pooja Til Oil, Bhimseni Camphor, Loban Agarbatti, Chandan Dhoop Sticks, Loban Dhoop Cones and Ghee Wicks"
                width={1335}
                height={1178}
                priority
                sizes="(max-width: 1024px) 70vw, 420px"
                className="h-auto w-full drop-shadow-[0_26px_32px_rgba(43,23,14,0.22)]"
              />
            </div>

            {/* Rotating seal */}
            <div className="shadow-glow absolute -top-2 -right-1 z-20 h-[56px] w-[56px] rounded-full border border-gold/35 bg-ivory sm:h-[68px] sm:w-[68px]">
              <motion.div
                className="absolute inset-0"
                animate={reduce ? undefined : { rotate: 360 }}
                transition={reduce ? undefined : { repeat: Infinity, ease: "linear", duration: 30 }}
              >
                <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
                  <defs>
                    <path id="seal-circle" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" />
                  </defs>
                  <text fill="#2b170e" style={{ fontSize: "8px", fontWeight: 400, letterSpacing: "1.7px" }}>
                    <textPath href="#seal-circle" startOffset="0">
                      PURE • TRUSTED • DELIVERED •
                    </textPath>
                  </text>
                </svg>
              </motion.div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Flame className="h-5 w-5 text-saffron" aria-hidden />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Benefits strip                                                   */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-y border-gold/20 bg-ivory">
        <div className="container-x grid grid-cols-2 gap-3 py-6 lg:grid-cols-4 lg:gap-5">
          {BENEFITS.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <div className="group flex items-center gap-3 rounded-2xl border border-espresso/6 bg-cream/60 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:bg-cream hover:shadow-card">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-saffron/10 text-saffron transition-colors duration-300 group-hover:bg-saffron group-hover:text-white">
                  <item.icon className="h-[17px] w-[17px]" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[1rem] leading-tight text-espresso">{item.title}</span>
                  <span className="mt-0.5 block text-[11.5px] leading-snug text-clay">{item.text}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Banner slider                                                    */}
      {/* ---------------------------------------------------------------- */}
      <BannerSlider slides={BANNER_SLIDES} />

      {/* ---------------------------------------------------------------- */}
      {/* Shop by category — round thumbnails                              */}
      {/* ---------------------------------------------------------------- */}
      {categories.length > 0 && (
        <section className="section-pad relative overflow-hidden bg-ivory">
          <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-saffron/8 blur-3xl" />
          <div className="container-x relative">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="eyebrow eyebrow-center justify-center">Fragrances for divine experiences</p>
              <h2 className="display-title mt-3 text-[1.65rem] text-espresso sm:text-[2rem] lg:text-[2.3rem]">
                Pick what your <em className="text-gleam not-italic">puja needs.</em>
              </h2>
            </Reveal>

            <div className="mt-9 flex flex-wrap justify-center gap-x-6 gap-y-7 sm:gap-x-10 lg:mt-12 lg:gap-x-12">
              {categories.map((product, index) => {
                const count = products.filter((p) => p.category === product.category).length;
                return (
                  <Reveal key={product.category} delay={index * 0.05}>
                    <Link
                      href={`/shop?category=${encodeURIComponent(product.category)}`}
                      className="group flex w-[104px] flex-col items-center text-center sm:w-[132px] lg:w-[148px]"
                    >
                      <span className="relative block aspect-square w-full overflow-hidden rounded-full border-[3px] border-gold/50 bg-sand shadow-card transition-all duration-500 group-hover:-translate-y-1.5 group-hover:border-saffron group-hover:shadow-glow">
                        <Image
                          src={product.image}
                          alt={product.category}
                          fill
                          sizes="150px"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                        />
                      </span>
                      <span className="mt-3 block font-display text-[0.95rem] leading-tight text-espresso transition-colors duration-300 group-hover:text-saffron sm:text-[1.05rem]">
                        {product.category}
                      </span>
                      <span className="mt-1 block text-[9.5px] font-semibold tracking-[0.16em] text-clay/80 uppercase">
                        {count} {count === 1 ? "product" : "products"}
                      </span>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ---------------------------------------------------------------- */}
      {/* Devotees' favourite — tabs + auto-sliding product cards          */}
      {/* ---------------------------------------------------------------- */}
      <FavouriteProducts products={products} />

      {/* ---------------------------------------------------------------- */}
      {/* Daily ritual                                                     */}
      {/* ---------------------------------------------------------------- */}
      <section className="section-pad relative overflow-hidden bg-ivory">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-saffron/8 blur-3xl" />
        <div className="container-x relative">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow eyebrow-center justify-center">A simple daily ritual</p>
            <h2 className="display-title mt-3 text-[1.65rem] text-espresso sm:text-[2rem] lg:text-[2.3rem]">
              Four small steps, <em className="text-gleam not-italic">one calm moment.</em>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[13.5px] leading-relaxed text-clay">
              A puja at home does not need to be long or loud. A few good essentials and some quiet minutes are enough
              to start the day well, or to close it with a peaceful mind.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-5">
            {RITUAL.map((item, index) => (
              <Reveal key={item.step} delay={index * 0.07} className="h-full">
                <div className="group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-espresso/8 bg-cream/70 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:bg-cream hover:shadow-card">
                  <div className="relative flex h-[172px] items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_55%,rgba(240,138,36,0.16),rgba(255,250,242,0)_68%)] px-4 pt-5">
                    <span className="absolute top-4 right-5 font-display text-lg text-gold/60">{item.step}</span>
                    <Image
                      src={item.image}
                      alt={item.alt}
                      width={736}
                      height={736}
                      sizes="(max-width: 640px) 60vw, (max-width: 1024px) 40vw, 280px"
                      className="h-full w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5 pt-4">
                    <h3 className="font-display text-[1.08rem] leading-tight text-espresso">{item.title}</h3>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-clay">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Story                                                            */}
      {/* ---------------------------------------------------------------- */}
      <section className="section-pad relative overflow-hidden bg-cream">
        <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-saffron/8 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
        <div className="container-x relative grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8">
          {/* Text — left */}
          <div className="text-center lg:text-left">
            <Reveal>
              <p className="eyebrow justify-center lg:justify-start">The complete collection</p>
              <h2 className="display-title mt-3 text-[1.55rem] leading-[1.12] text-espresso sm:text-[1.85rem] lg:text-[1.55rem] lg:whitespace-nowrap xl:text-[1.9rem]">
                Your complete <em className="text-gleam not-italic">sacred pooja collection.</em>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[14px] leading-relaxed text-clay lg:mx-0">
                100% pure, natural and devotionally crafted ritual essentials for daily prayers and festivals.
              </p>
            </Reveal>

            <Reveal delay={0.07}>
              <div className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
                {COLLECTION_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-gold/40 bg-ivory/85 px-3 py-1 text-[10.5px] font-semibold tracking-[0.08em] text-espresso/80 uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[12px] font-medium text-clay lg:justify-start">
                {COLLECTION_POINTS.map((point) => (
                  <li key={point} className="inline-flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-saffron" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
                <Link href="/shop" className="btn btn-primary shine shadow-glow">
                  Shop entire collection
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link href="/about" className="btn btn-outline shine">
                  Our story
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Image — right */}
          <Reveal delay={0.1} className="relative mx-auto w-full max-w-[520px]">
            <div className="pointer-events-none absolute top-1/2 left-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(240,138,36,0.24),rgba(240,138,36,0)_65%)] blur-2xl" />
            <Link
              href="/shop"
              aria-label="Explore the complete Deepamrit pooja collection"
              className="group relative z-10 block overflow-hidden rounded-[1.3rem] border border-gold/30 bg-[#4a1216] shadow-soft transition-transform duration-500 hover:-translate-y-1"
            >
              <div className="sheen relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src="/images/pooja-collection-banner.webp"
                  alt="Deepamrit complete sacred pooja collection — pooja ghee, pooja til oil, Bhimseni camphor, agarbatti, dhoop sticks, dhoop cones and ghee wicks"
                  fill
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Registrations & trust (same block as the About page)             */}
      {/* ---------------------------------------------------------------- */}
      <TrustBadges />

      {/* ---------------------------------------------------------------- */}
      {/* CTA                                                              */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative overflow-hidden py-12 md:py-16">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-gold/25 bg-sand px-6 py-10 sm:rounded-[2.25rem] sm:px-10 md:py-12">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(255,250,242,0.85),transparent_70%)]" />
              <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 opacity-50">
                <div className="mandala absolute inset-0" />
              </div>
              <div className="pointer-events-none absolute -right-24 -bottom-28 h-80 w-80 opacity-50">
                <div className="mandala absolute inset-0" />
              </div>

              <div className="relative grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
                <div className="text-center lg:text-left">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 bg-ivory shadow-card lg:mx-0">
                    <Image src="/images/logo-mark.png" alt="" width={128} height={128} className="h-9 w-9" />
                  </div>
                  <p className="eyebrow mt-5 justify-center lg:justify-start">Start today</p>
                  <h2 className="display-title mt-3 text-[1.65rem] text-espresso sm:text-[2rem] lg:text-[2.2rem]">
                    Complete your puja thali, <em className="text-gleam not-italic">with pure essentials.</em>
                  </h2>
                  <p className="mx-auto mt-4 max-w-xl text-[13.5px] leading-relaxed text-clay sm:text-sm lg:mx-0">
                    From Pooja Ghee and Til Oil to Bhimseni Camphor, Agarbatti and Cow Ghee Wicks — everything a daily
                    puja needs, delivered to your door. Choose Cash on Delivery or UPI.
                  </p>
                  <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
                    <Link href="/shop" className="btn btn-primary shine shadow-glow">
                      Shop all products
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                    <Link href="/contact" className="btn btn-outline">
                      Talk to us
                    </Link>
                  </div>
                </div>

                <div className="relative mx-auto w-full max-w-[330px] sm:max-w-[380px]">
                  <div className="pointer-events-none absolute top-1/2 left-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(240,138,36,0.28),rgba(240,138,36,0)_65%)] blur-2xl" />
                  <div className="pointer-events-none absolute top-1/2 left-1/2 h-[104%] w-[104%] -translate-x-1/2 -translate-y-1/2">
                    <div className="mandala absolute inset-0" />
                  </div>
                  <Image
                    src="/images/puja-thali.webp"
                    alt="Traditional Lakshmi puja thali with kalash, diya, flowers and Prasad"
                    width={736}
                    height={736}
                    sizes="(max-width: 1024px) 80vw, 380px"
                    className="relative z-10 h-auto w-full drop-shadow-[0_22px_26px_rgba(43,23,14,0.22)]"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* FAQ                                                              */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative bg-cream pb-16 md:pb-20">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">Your questions</p>
            <h2 className="display-title mt-3 text-[1.65rem] text-espresso sm:text-[2rem]">
              Asked often, <em className="text-gleam not-italic">answered simply.</em>
            </h2>
            <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-clay">
              These are the questions we hear most. Still unsure about something? Message us on WhatsApp — we reply
              quickly.
            </p>
            <Link href="/contact" className="btn btn-outline btn-sm shine mt-5">
              Ask us anything
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="divide-y divide-espresso/10 border-y border-espresso/10">
              {FAQS.map((faq) => (
                <details key={faq.q} className="faq-item group py-4">
                  <summary className="flex items-center justify-between gap-5 text-left">
                    <span className="font-display text-[1.05rem] leading-snug text-espresso transition-colors group-hover:text-saffron sm:text-[1.15rem]">
                      {faq.q}
                    </span>
                    <span className="faq-icon flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-espresso/15 text-espresso transition-all duration-300">
                      <Plus className="h-3.5 w-3.5" aria-hidden />
                    </span>
                  </summary>
                  <p className="max-w-2xl pt-2.5 pr-10 text-[13px] leading-relaxed text-clay">{faq.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
