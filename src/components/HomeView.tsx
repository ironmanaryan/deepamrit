"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Droplets,
  Flame,
  HeartHandshake,
  Lamp,
  Leaf,
  PackageCheck,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  Wind,
} from "lucide-react";
import BannerSlider from "./BannerSlider";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";
import { formatINR } from "@/lib/format";
import type { Product, Settings } from "@/lib/types";

type HomeViewProps = {
  products: Product[];
  settings: Settings;
};

const PILLARS = [
  { icon: ShieldCheck, title: "Pure", text: "No mixing, no shortcuts." },
  { icon: Leaf, title: "Authentic", text: "Chosen for everyday puja." },
  { icon: HeartHandshake, title: "Careful", text: "Packed like it is for our own home." },
];

const BENEFITS = [
  { icon: Truck, title: "Fast delivery", text: "Dispatched in 1–2 working days" },
  { icon: Banknote, title: "COD & UPI", text: "Pay at your door or scan to pay" },
  { icon: PackageCheck, title: "Safe packing", text: "Leak-proof, tightly sealed" },
  { icon: Sparkles, title: "Puja, all sorted", text: "Ghee, wicks, camphor & agarbatti" },
];

const RITUAL = [
  {
    icon: Flame,
    step: "01",
    title: "Light the diya",
    text: "Place a Cow Ghee Wick in a clean diya and fill it with a little Pure Pooja Ghee or Pooja Til Oil. A steady flame is all it takes.",
  },
  {
    icon: Leaf,
    step: "02",
    title: "Offer agarbatti",
    text: "Light one premium agarbatti stick — rose, mogra, lavender, sandalwood or loban — and let the soft fragrance settle the room before you sit down to pray.",
  },
  {
    icon: Sparkles,
    step: "03",
    title: "Do the aarti",
    text: "Circle the thali while the camphor glows in the plate. The clean, fresh scent stays gently in the air.",
  },
  {
    icon: HeartHandshake,
    step: "04",
    title: "Close with a prayer",
    text: "Fold your hands, take a quiet breath and begin your day — or end it — on a calm note.",
  },
];

const PROMISES = [
  {
    icon: Leaf,
    title: "Pure ghee and til oil",
    text: "Only pure Pooja Ghee and sesame til oil go into every jar and bottle. No blends, no shortcuts.",
  },
  {
    icon: Flame,
    title: "Camphor that burns fully",
    text: "Bhimseni camphor burns to the last bit. Nothing is left behind in the plate.",
  },
  {
    icon: Sparkles,
    title: "Clean burn, less smoke",
    text: "Our ghee, til oil, camphor and agarbatti burn clean — a steady flame and a fresh, light fragrance.",
  },
  {
    icon: PackageCheck,
    title: "Packed like it is our own",
    text: "Every jar and pouch is sealed well. No leaks, no breakage on the way.",
  },
];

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
    alt: "Deepamrit puja essentials — transform your daily prayers into a divine experience",
    href: "/shop",
  },
  {
    image: "/images/banners/slide-2.webp",
    alt: "Pooja Til Oil — 100% pure and natural for pooja, deepam and daily rituals",
    href: "/shop?category=Puja%20Oil",
  },
  {
    image: "/images/banners/slide-3.webp",
    alt: "Bhimseni Camphor and Ghee Wicks — 100% pure, smokeless and divine flame",
    href: "/shop?category=Camphor",
  },
  {
    image: "/images/banners/slide-4.webp",
    alt: "Premium incense collection — agarbatti, dhoop sticks and dhoop cones",
    href: "/shop?category=Agarbatti",
  },
  {
    image: "/images/banners/slide-5.webp",
    alt: "Shri Hanuman Chalisa — sacred wooden keepsake, perfect for gifting",
    href: "/shop",
  },
  {
    image: "/images/banners/slide-6.webp",
    alt: "Pure Pooja Ghee — enhances your rituals for a more divine experience",
    href: "/shop?category=Puja%20Ghee",
  },
];

const CATEGORY_ICONS: Record<string, typeof Flame> = {
  "Puja Ghee": Droplets,
  "Puja Oil": Lamp,
  Camphor: Sparkles,
  Agarbatti: Wind,
  Wicks: Flame,
};

export default function HomeView({ products, settings }: HomeViewProps) {
  const reduce = useReducedMotion();

  const heroProduct =
    products.find((p) => p.slug === "pure-pooja-ghee-1l") ?? products.find((p) => p.featured) ?? products[0] ?? null;
  const tilOil = products.find((p) => p.slug === "pooja-til-oil-1l") ?? products[1] ?? null;
  const camphor = products.find((p) => p.slug === "bhimseni-camphor-jar") ?? products[2] ?? null;
  const storyMain =
    products.find((p) => p.slug === "bhimseni-camphor-jar") ?? products.find((p) => p.id !== heroProduct?.id) ?? products[0] ?? null;
  const storySmall =
    products.find((p) => p.slug === "pooja-til-oil-1l") ?? products.find((p) => p.id !== storyMain?.id) ?? null;

  const categories = Array.from(new Map(products.map((p) => [p.category, p])).values());

  const featured = products.filter((p) => p.featured);
  const collection = (featured.length > 0 ? featured : products).slice(0, 8);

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
            className="relative mx-auto w-full max-w-[460px]"
          >
            <div className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(240,138,36,0.3),rgba(240,138,36,0)_65%)] blur-2xl" />
            <div className="pointer-events-none absolute top-1/2 left-1/2 h-[112%] w-[112%] -translate-x-1/2 -translate-y-1/2">
              <div className="mandala absolute inset-0" />
            </div>

            {/* Arch image */}
            <div className="group relative mx-auto w-[70%] max-w-[320px] sm:w-[72%]">
              <div className="arch shine relative aspect-[4/5] overflow-hidden border-[6px] border-ivory bg-sand shadow-soft transition-transform duration-500 group-hover:-translate-y-1.5">
                {heroProduct ? (
                  <Image
                    src={heroProduct.image}
                    alt={heroProduct.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 70vw, 320px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-sand">
                    <Image src="/images/logo-mark.png" alt="Deepamrit" width={128} height={128} className="h-24 w-24" />
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-espresso/60 via-espresso/10 to-transparent" />
                {heroProduct && (
                  <div className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/25 bg-espresso/55 px-3.5 py-1.5 text-[9px] font-semibold tracking-[0.16em] whitespace-nowrap text-cream uppercase backdrop-blur-md">
                    {heroProduct.name} • {heroProduct.weight}
                  </div>
                )}
              </div>
            </div>

            {/* Rotating seal */}
            <div className="shadow-glow absolute -top-1 right-0 z-20 h-[72px] w-[72px] rounded-full border border-gold/35 bg-ivory sm:h-[84px] sm:w-[84px]">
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

            {/* Floating product cards */}
            {tilOil && (
              <Link
                href={`/product/${tilOil.slug}`}
                className="floaty absolute top-[20%] left-0 z-20 flex w-[134px] items-center gap-2 rounded-2xl border border-white/70 bg-ivory/95 p-2 shadow-card backdrop-blur-sm transition-transform duration-300 hover:scale-[1.04] sm:w-[156px] sm:gap-2.5 sm:p-2.5"
              >
                <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-gold/30 bg-sand sm:h-11 sm:w-11">
                  <Image src={tilOil.image} alt="" fill sizes="48px" className="object-cover" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[8px] font-bold tracking-[0.16em] text-saffron uppercase">
                    Daily puja
                  </span>
                  <span className="mt-0.5 block font-display text-[0.86rem] leading-[1.08] text-espresso">
                    {tilOil.name}
                  </span>
                  <span className="mt-0.5 block text-[10.5px] font-semibold text-clay">{formatINR(tilOil.price)}</span>
                </span>
              </Link>
            )}

            {camphor && (
              <Link
                href={`/product/${camphor.slug}`}
                className="floaty-slow absolute right-0 bottom-[9%] z-20 flex w-[134px] items-center gap-2 rounded-2xl border border-white/70 bg-ivory/95 p-2 shadow-card backdrop-blur-sm transition-transform duration-300 hover:scale-[1.04] sm:w-[156px] sm:gap-2.5 sm:p-2.5"
              >
                <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-gold/30 bg-sand sm:h-11 sm:w-11">
                  <Image src={camphor.image} alt="" fill sizes="48px" className="object-cover" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[8px] font-bold tracking-[0.16em] text-saffron uppercase">
                    Aarti favourite
                  </span>
                  <span className="mt-0.5 block font-display text-[0.86rem] leading-[1.08] text-espresso">
                    {camphor.name}
                  </span>
                  <span className="mt-0.5 block text-[10.5px] font-semibold text-clay">
                    {formatINR(camphor.price)}
                  </span>
                </span>
              </Link>
            )}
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
      {/* Categories — rich tiles                                          */}
      {/* ---------------------------------------------------------------- */}
      {categories.length > 0 && (
        <section className="relative bg-cream pt-2 pb-14 md:pb-20">
          <div className="container-x">
            <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">Categories</p>
                <h2 className="display-title mt-3 text-[1.65rem] text-espresso sm:text-[2rem] lg:text-[2.3rem]">
                  Everything for your <em className="text-gleam not-italic">daily puja.</em>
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

            <div
              className={`mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:mt-11 lg:gap-5 ${
                categories.length >= 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"
              }`}
            >
              {categories.map((product, index) => {
                const Icon = CATEGORY_ICONS[product.category] ?? Sparkles;
                const count = products.filter((p) => p.category === product.category).length;
                return (
                  <Reveal key={product.category} delay={index * 0.05} className="h-full">
                    <Link
                      href={`/shop?category=${encodeURIComponent(product.category)}`}
                      className="group relative flex h-full min-h-[170px] flex-col items-center justify-center overflow-hidden rounded-[1.4rem] border border-gold/35 px-4 py-7 text-center shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:border-gold hover:shadow-soft sm:min-h-[195px]"
                      style={{
                        backgroundImage:
                          "radial-gradient(80% 90% at 50% 0%, rgba(217,106,31,0.35), transparent 62%), linear-gradient(160deg, #4a1410 0%, #6d1d17 48%, #3a0f0c 100%)",
                      }}
                    >
                      <span className="pointer-events-none absolute -right-10 -bottom-12 h-40 w-40 opacity-20 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-12">
                        <span className="mandala mandala-soft absolute inset-0 block" />
                      </span>
                      <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-gold/45 bg-cream/[0.07] text-butter transition-all duration-500 group-hover:border-flame/70 group-hover:bg-saffron group-hover:text-white">
                        <Icon className="h-7 w-7" aria-hidden />
                      </span>
                      <span className="relative mt-4 block font-display text-[1.12rem] leading-tight text-cream sm:text-[1.22rem]">
                        {product.category}
                      </span>
                      <span className="relative mt-1.5 block text-[9.5px] font-bold tracking-[0.2em] text-gold uppercase">
                        {count} {count === 1 ? "product" : "products"}
                      </span>
                      <span className="relative mt-3 inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] text-butter/80 uppercase transition-colors duration-300 group-hover:text-flame">
                        Shop now
                        <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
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
      {/* Collection                                                       */}
      {/* ---------------------------------------------------------------- */}
      <section id="collection" className="section-pad relative bg-cream">
        <div className="container-x">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">Shop puja essentials</p>
              <h2 className="display-title mt-3 text-[1.65rem] text-espresso sm:text-[2rem] lg:text-[2.3rem]">
                Everything for your daily puja, <em className="text-gleam not-italic">all pure.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="max-w-sm md:text-right">
              <p className="text-[13.5px] leading-relaxed text-clay">
                Pooja Ghee, Til Oil and Cow Ghee Wicks for your diya, Bhimseni Camphor for aarti and premium Agarbatti
                for a calm room — handpicked for your home mandir.
              </p>
              <Link
                href="/shop"
                className="link-underline mt-3 text-[11.5px] font-bold tracking-[0.14em] text-espresso uppercase hover:text-saffron"
              >
                View all products
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </Reveal>
          </div>

          {collection.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-x-6">
              {collection.map((product, index) => (
                <Reveal key={product.id} delay={index * 0.07} className="h-full">
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-3xl border border-dashed border-espresso/15 bg-ivory px-6 py-14 text-center">
              <p className="font-display text-2xl text-espresso">New products are on the way.</p>
              <p className="mt-2 text-sm text-clay">Please check back soon.</p>
            </div>
          )}

          <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[10.5px] font-semibold tracking-[0.16em] text-clay uppercase">
            <span className="inline-flex items-center gap-2">
              <Truck className="h-4 w-4 text-saffron" aria-hidden />
              Free shipping above {formatINR(settings.freeShippingAbove)}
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

      {/* ---------------------------------------------------------------- */}
      {/* Promo band                                                       */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative bg-cream pb-4 md:pb-8">
        <div className="container-x">
          <Reveal>
            <div
              className="relative flex flex-col items-center gap-6 overflow-hidden rounded-[2rem] px-6 py-9 text-center sm:px-10 md:flex-row md:justify-between md:text-left"
              style={{
                backgroundImage:
                  "radial-gradient(70% 120% at 92% 0%, rgba(240,138,36,0.4), transparent 60%), linear-gradient(120deg, #2b170e 0%, #3d2113 55%, #2b170e 100%)",
              }}
            >
              <div className="pointer-events-none absolute -top-24 -left-16 h-64 w-64 opacity-25">
                <div className="mandala mandala-soft absolute inset-0" />
              </div>
              <div className="relative">
                <p className="text-[10px] font-bold tracking-[0.24em] text-butter uppercase">Limited-time comfort</p>
                <h2 className="display-title mt-2 text-[1.5rem] leading-tight text-cream sm:text-[1.9rem] lg:text-[2.1rem]">
                  Free delivery on orders above{" "}
                  <em className="text-flame not-italic">{formatINR(settings.freeShippingAbove)}</em>
                </h2>
                <p className="mt-2 text-[13px] leading-relaxed text-cream/70">
                  Pay by Cash on Delivery or UPI. Packed tight and shipped across India.
                </p>
              </div>
              <div className="relative flex flex-wrap justify-center gap-3 md:shrink-0">
                <Link href="/shop" className="btn btn-primary shine shadow-glow">
                  Order now
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <a href={`tel:${settings.contactPhone.replace(/\s+/g, "")}`} className="btn border border-cream/30 text-cream hover:bg-cream hover:text-espresso">
                  Call to order
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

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
                <div className="group relative flex h-full flex-col rounded-[1.4rem] border border-espresso/8 bg-cream/70 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:bg-cream hover:shadow-card">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-saffron/10 text-saffron transition-colors duration-300 group-hover:bg-saffron group-hover:text-white">
                      <item.icon className="h-[17px] w-[17px]" aria-hidden />
                    </span>
                    <span className="font-display text-lg text-gold/60">{item.step}</span>
                  </div>
                  <h3 className="mt-4 font-display text-[1.08rem] leading-tight text-espresso">{item.title}</h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-clay">{item.text}</p>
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
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative mx-auto w-full max-w-[420px]">
            {storyMain ? (
              <>
                <div className="group relative w-[80%] sm:ml-6">
                  <div className="arch absolute -inset-3 border border-gold/45" aria-hidden />
                  <div className="arch shine relative aspect-[4/5] overflow-hidden bg-sand shadow-soft">
                    <Image
                      src={storyMain.image}
                      alt={storyMain.name}
                      fill
                      sizes="(max-width: 1024px) 70vw, 320px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
                {storySmall && (
                  <div className="absolute right-0 bottom-6 aspect-[4/5] w-[40%] max-w-[170px] overflow-hidden rounded-[1.5rem] border-[5px] border-cream bg-sand shadow-card">
                    <Image
                      src={storySmall.image}
                      alt={storySmall.name}
                      fill
                      sizes="170px"
                      className="object-cover"
                    />
                  </div>
                )}
              </>
            ) : (
              <div className="arch flex aspect-[4/5] w-[80%] items-center justify-center bg-sand">
                <Image src="/images/logo-mark.png" alt="Deepamrit" width={128} height={128} className="h-24 w-24" />
              </div>
            )}
            <div className="shadow-glow absolute top-5 left-0 flex h-[72px] w-[72px] flex-col items-center justify-center rounded-full border border-gold/30 bg-espresso text-cream sm:left-1">
              <span className="font-display text-[1.15rem] leading-none">100%</span>
              <span className="mt-1 text-[7.5px] font-semibold tracking-[0.24em] text-gold uppercase">Pure</span>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow">Our story</p>
              <h2 className="display-title mt-3 text-[1.65rem] text-espresso sm:text-[2rem] lg:text-[2.3rem]">
                A small brand with <em className="text-gleam not-italic">one simple standard.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.07}>
              <p className="mt-5 text-[14px] leading-relaxed text-clay">
                Deepamrit started with a simple question: if we light a diya every day, why not use ghee and oil that
                are actually pure? We could not find a brand we fully trusted, so we made our own.
              </p>
              <p className="mt-3.5 text-[14px] leading-relaxed text-clay">
                So we kept the range small. Just Pooja Ghee, Til Oil, Cow Ghee Wicks, Bhimseni Camphor and premium
                Agarbatti — the few things a puja at home really needs. No fifty-product catalogue, no big claims. Only
                products we use ourselves.
              </p>
            </Reveal>

            <div className="mt-7 grid gap-3.5 sm:grid-cols-3">
              {PILLARS.map((pillar, index) => (
                <Reveal key={pillar.title} delay={0.1 + index * 0.06}>
                  <div className="h-full rounded-2xl border border-espresso/8 bg-ivory/80 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-card">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-saffron/10 text-saffron">
                      <pillar.icon className="h-4 w-4" aria-hidden />
                    </span>
                    <h3 className="mt-3 font-display text-[1.05rem] leading-none text-espresso">{pillar.title}</h3>
                    <p className="mt-1.5 text-[11.5px] leading-relaxed text-clay">{pillar.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.18}>
              <Link href="/about" className="btn btn-outline shine mt-7">
                Read our full story
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Promise                                                          */}
      {/* ---------------------------------------------------------------- */}
      <section
        className="section-pad relative overflow-hidden bg-espresso text-cream"
        style={{
          backgroundImage:
            "radial-gradient(55% 70% at 88% 8%, rgba(217,106,31,0.24), transparent 62%), radial-gradient(45% 60% at 0% 100%, rgba(196,154,82,0.14), transparent 65%)",
        }}
      >
        <div className="pointer-events-none absolute top-1/2 -right-40 h-[34rem] w-[34rem] -translate-y-1/2 opacity-30">
          <div className="mandala absolute inset-0" />
        </div>

        <div className="container-x relative">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow eyebrow-center justify-center text-gold">The Deepamrit promise</p>
            <h2 className="display-title mt-3 text-[1.65rem] text-cream sm:text-[2rem] lg:text-[2.3rem]">
              No mixing. <em className="text-flame not-italic">No excuses.</em>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[13.5px] leading-relaxed text-cream/65">
              We do not make fifty things. We make a few essentials, and we stand behind each one — honestly.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-5">
            {PROMISES.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.07} className="h-full">
                <div className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-cream/10 bg-cream/[0.045] p-5 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/35 hover:bg-cream/[0.08] hover:shadow-glow">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 bg-espresso/60 text-flame transition-colors duration-500 group-hover:border-flame/50">
                      <item.icon className="h-[18px] w-[18px]" aria-hidden />
                    </span>
                    <span className="font-display text-lg text-gold/45">0{index + 1}</span>
                  </div>
                  <h3 className="mt-5 font-display text-[1.12rem] leading-[1.15] text-cream">{item.title}</h3>
                  <p className="mt-2.5 text-[12.5px] leading-relaxed text-cream/60">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* CTA                                                              */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative overflow-hidden py-12 md:py-16">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-gold/25 bg-sand px-6 py-12 text-center sm:rounded-[2.25rem] sm:px-10 md:py-16">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(255,250,242,0.85),transparent_70%)]" />
              <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 opacity-50">
                <div className="mandala absolute inset-0" />
              </div>
              <div className="pointer-events-none absolute -right-24 -bottom-28 h-80 w-80 opacity-50">
                <div className="mandala absolute inset-0" />
              </div>

              <div className="relative mx-auto max-w-2xl">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 bg-ivory shadow-card">
                  <Image src="/images/logo-mark.png" alt="" width={128} height={128} className="h-9 w-9" />
                </div>
                <p className="eyebrow eyebrow-center mt-5 justify-center">Start today</p>
                <h2 className="display-title mt-3 text-[1.65rem] text-espresso sm:text-[2rem] lg:text-[2.3rem]">
                  Pure puja essentials, <em className="text-gleam not-italic">at your door.</em>
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-[13.5px] leading-relaxed text-clay sm:text-sm">
                  Order your daily puja essentials today. Choose Cash on Delivery or UPI — and get free delivery on
                  orders above {formatINR(settings.freeShippingAbove)}.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <Link href="/shop" className="btn btn-primary shine shadow-glow">
                    Shop all products
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                  <Link href="/contact" className="btn btn-outline">
                    Talk to us
                  </Link>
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
