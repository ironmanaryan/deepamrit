"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  ChevronDown,
  Headphones,
  Mail,
  PackageCheck,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import HeroSlider from "./HeroSlider";
import Reveal from "./Reveal";
import TrustBadges from "./TrustBadges";
import { useCart } from "./CartProvider";
import { discountPercent, formatINR } from "@/lib/format";
import { ratingFor } from "@/lib/rating";
import type { Product, Settings } from "@/lib/types";

type HomeViewProps = {
  products: Product[];
  settings: Settings;
};

const TRUST_STRIP = [
  { icon: Truck, label: "PAN India Delivery" },
  { icon: ShieldCheck, label: "Safe & Secure Payments" },
  { icon: BadgeCheck, label: "Quality Assured" },
  { icon: Award, label: "Trusted Brand" },
  { icon: PackageCheck, label: "Easy Returns" },
];

const RITUAL = [
  { image: "/images/ritual/ritual-1.webp", alt: "Golden diya with a glowing flame", step: "01", title: "Light the Diya" },
  {
    image: "/images/ritual/ritual-2.webp",
    alt: "Incense holder with lit agarbatti sticks",
    step: "02",
    title: "Offer Agarbatti",
  },
  { image: "/images/ritual/ritual-3.webp", alt: "Golden kalash with coconut and flowers", step: "03", title: "Do the Aarti" },
  { image: "/images/ritual/ritual-4.webp", alt: "Radha Krishna in a calm prayer pose", step: "04", title: "Close with a Prayer" },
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

const ARTICLES = [
  { slug: "daily-pooja-essentials-checklist", title: "Daily Pooja Essentials Checklist" },
  { slug: "agarbatti-vs-dhoop-sticks", title: "Agarbatti vs Dhoop Sticks: What to Choose?" },
  { slug: "benefits-of-pooja-ghee-in-rituals", title: "Benefits of Pooja Ghee in Rituals" },
  { slug: "significance-of-camphor-in-worship", title: "Significance of Camphor in Worship" },
];

const MARKETPLACES = [
  { name: "Flipkart", soon: false, className: "text-[#2874f0] italic font-extrabold text-[20px] sm:text-[24px]" },
  { name: "amazon", soon: false, className: "text-espresso font-extrabold text-[20px] sm:text-[24px] tracking-tight" },
  { name: "meesho", soon: false, className: "text-[#9f2089] font-extrabold text-[20px] sm:text-[24px] lowercase" },
  { name: "Myntra", soon: true, className: "text-[#ee5a6c] font-extrabold text-[17px] sm:text-[20px]" },
  { name: "JioMart", soon: true, className: "text-[#d81b3a] font-extrabold text-[17px] sm:text-[20px]" },
  { name: "Quick Commerce", soon: true, className: "text-espresso font-extrabold text-[15px] sm:text-[17px]", sub: "Blinkit, Zepto & more" },
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="flex items-center justify-center gap-3 text-center sm:gap-4">
      <span
        className="hidden h-px w-14 shrink-0 sm:block sm:w-20"
        style={{ backgroundImage: "linear-gradient(to right, transparent, rgba(95,33,25,0.45))" }}
        aria-hidden
      />
      <span className="display-title text-[1.45rem] leading-tight text-maroon sm:text-[1.8rem] lg:text-[2rem]">{children}</span>
      <span
        className="hidden h-px w-14 shrink-0 sm:block sm:w-20"
        style={{ backgroundImage: "linear-gradient(to left, transparent, rgba(95,33,25,0.45))" }}
        aria-hidden
      />
    </h2>
  );
}

export default function HomeView({ products, settings }: HomeViewProps) {
  const { addItem } = useCart();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  const find = (slug: string) => products.find((p) => p.slug === slug);
  const firstIn = (category: string) => products.find((p) => p.category === category);

  const newArrivals = (() => {
    const byNewest = [...products].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
    const flagged = byNewest.filter((p) => p.newArrival);
    return (flagged.length > 0 ? flagged : byNewest).slice(0, 5);
  })();

  const categoryTiles = [
    { label: "Camphor (Bhimseni)", href: "/shop?category=Camphor", image: firstIn("Camphor")?.image },
    { label: "Agarbatti (Incense Sticks)", href: "/shop?category=Agarbatti", image: firstIn("Agarbatti")?.image },
    { label: "Dhoop Sticks (Bamboo Less)", href: "/shop?category=Agarbatti", image: "/images/ritual/ritual-2.webp" },
    { label: "Pooja Ghee (Non-Edible)", href: "/shop?category=Puja%20Ghee", image: firstIn("Puja Ghee")?.image },
    { label: "Pooja Til Oil (Sesame Oil)", href: "/shop?category=Puja%20Oil", image: firstIn("Puja Oil")?.image },
    { label: "Ghee Wicks (Ready-to-Use)", href: "/shop?category=Wicks", image: firstIn("Wicks")?.image },
    { label: "Havan Samagri", href: "/shop", image: "/images/ritual/ritual-3.webp" },
  ];

  const gheeImage = firstIn("Puja Ghee")?.image ?? "/images/products/pure-pooja-ghee-1l.webp";
  const agarbattiImage = find("loban-agarbatti-100g")?.image ?? firstIn("Agarbatti")?.image ?? "/images/products/loban-agarbatti.webp";
  const articleImages = [
    "/images/ritual/ritual-1.webp",
    "/images/ritual/ritual-2.webp",
    gheeImage,
    firstIn("Camphor")?.image ?? "/images/products/bhimseni-camphor-jar.webp",
  ];

  const submitNewsletter = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Newsletter Subscriber",
          email: email.trim(),
          subject: "Newsletter subscription",
          message: `Please add ${email.trim()} to the Deepamrit newsletter list.`,
        }),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("done");
      setEmail("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      {/* ---------------------------------------------------------------- */}
      {/* Auto-sliding banner carousel                                     */}
      {/* ---------------------------------------------------------------- */}
      <HeroSlider />

      {/* ---------------------------------------------------------------- */}
      {/* Trust strip                                                      */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-b border-gold/20 bg-ivory">
        <div className="container-x grid grid-cols-2 divide-x divide-gold/20 sm:grid-cols-3 lg:grid-cols-5">
          {TRUST_STRIP.map((item, index) => (
            <div
              key={item.label}
              className={`flex items-center justify-center gap-3 px-3 py-4 ${index === 4 ? "col-span-2 sm:col-span-1" : ""}`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-maroon/20 bg-cream text-maroon">
                <item.icon className="h-[18px] w-[18px]" aria-hidden />
              </span>
              <span className="font-display text-[12.5px] leading-tight text-espresso sm:text-[13.5px]">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Shop by category                                                 */}
      {/* ---------------------------------------------------------------- */}
      {products.length > 0 && (
        <section className="bg-cream pt-10 pb-8 md:pt-12">
          <div className="container-x">
            <SectionTitle>Shop by Category</SectionTitle>
            <div className="mt-6 flex gap-3 overflow-x-auto pb-3 [scrollbar-width:thin] lg:grid lg:grid-cols-7 lg:gap-4 lg:overflow-visible lg:pb-0">
              {categoryTiles.map((tile) => (
                <Link
                  key={tile.label}
                  href={tile.href}
                  className="group w-[128px] shrink-0 rounded-2xl border border-gold/25 bg-ivory p-2.5 pb-3 shadow-[0_14px_30px_-24px_rgba(43,23,14,0.5)] transition-all duration-300 hover:-translate-y-1 hover:border-maroon/40 hover:shadow-card sm:w-[150px] lg:w-auto"
                >
                  <span className="relative block aspect-square overflow-hidden rounded-xl bg-sand">
                    {tile.image && (
                      <Image
                        src={tile.image}
                        alt={tile.label}
                        fill
                        sizes="(max-width: 1024px) 150px, 180px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                  </span>
                  <span className="mt-2.5 flex items-center justify-between gap-1.5 px-0.5">
                    <span className="font-display text-[11.5px] leading-[1.2] text-espresso transition-colors group-hover:text-maroon sm:text-[12px]">
                      {tile.label}
                    </span>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-maroon text-cream transition-colors group-hover:bg-saffron">
                      <ArrowRight className="h-3 w-3" aria-hidden />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------------------------------------------------------------- */}
      {/* New arrivals                                                     */}
      {/* ---------------------------------------------------------------- */}
      {newArrivals.length > 0 && (
        <section className="bg-cream pt-2 pb-10 md:pb-12">
          <div className="container-x">
            <Reveal className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-full border-2 border-gold bg-ivory leading-none shadow-[0_8px_18px_-12px_rgba(196,154,82,0.9)]">
                  <Sparkles className="h-4 w-4 text-maroon" aria-hidden />
                  <span className="mt-1 font-display text-[8px] tracking-[0.12em] text-maroon uppercase">New</span>
                </span>
                <div>
                  <h2 className="display-title text-[1.5rem] leading-tight text-maroon sm:text-[1.8rem] lg:text-[2rem]">
                    New Arrivals
                  </h2>
                  <p className="mt-0.5 text-[11.5px] text-clay sm:text-xs">Fresh additions to our pooja range.</p>
                </div>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-1.5 rounded-full bg-maroon px-5 py-2.5 text-[11.5px] font-bold tracking-[0.08em] text-cream uppercase transition-colors hover:bg-espresso"
              >
                View All Products
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </Reveal>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
              {newArrivals.map((product) => (
                <BestsellerCard key={product.id} product={product} onAdd={() => addItem(product)} />
              ))}
            </div>

            <Reveal className="mt-6">
              <Link
                href="/shop"
                aria-label="Shop the Deepamrit Diwali Essentials Collection"
                className="group relative block overflow-hidden rounded-2xl border border-gold/30 shadow-soft"
              >
                <Image
                  src="/images/banners/diwali-collection.webp"
                  alt="Deepamrit Diwali Essentials Collection — pooja ghee, til oil, loban agarbatti, chandan dhoop stick, loban dhoop cones, Bhimseni camphor and ghee wicks"
                  width={1600}
                  height={633}
                  sizes="(max-width: 1280px) 100vw, 1240px"
                  className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      {/* ---------------------------------------------------------------- */}
      {/* Promo cards                                                      */}
      {/* ---------------------------------------------------------------- */}
      <section className="bg-cream pb-10 md:pb-12">
        <div className="container-x grid gap-4 lg:grid-cols-2">
          <Reveal>
            <div className="relative flex min-h-[210px] items-center overflow-hidden rounded-[1.5rem] bg-maroon px-6 py-7 shadow-soft sm:px-8">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(70% 90% at 85% 50%, rgba(240,138,36,0.45), transparent 60%), linear-gradient(120deg, #4a1216 0%, #6d1d1f 55%, #8f3222 100%)",
                }}
              />
              <div className="relative z-10 max-w-[55%]">
                <span className="inline-block rounded-md bg-butter px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] text-maroon uppercase">
                  New Launch
                </span>
                <h3 className="display-title mt-3 text-[1.35rem] leading-tight text-cream sm:text-[1.6rem]">
                  Premium Dhoop &amp; Agarbatti
                </h3>
                <p className="mt-2 text-[12px] leading-snug text-cream/80 sm:text-[12.5px]">
                  Bamboo Less | Long Lasting Fragrance
                </p>
                <Link
                  href="/shop?category=Agarbatti"
                  className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-butter px-5 py-2.5 text-[11px] font-bold tracking-[0.1em] text-maroon uppercase transition-colors hover:bg-cream"
                >
                  Explore Range
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
              <div className="pointer-events-none absolute top-1/2 right-4 z-10 h-[150px] w-[42%] -translate-y-1/2 sm:right-6 sm:h-[180px]">
                <div className="relative h-full w-full overflow-hidden rounded-2xl border border-butter/25 bg-sand shadow-[0_18px_36px_-20px_rgba(0,0,0,0.7)]">
                  <Image src={agarbattiImage} alt="Deepamrit premium agarbatti" fill sizes="(max-width: 1024px) 45vw, 220px" className="object-cover" />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.07}>
            <div className="relative flex min-h-[210px] items-center overflow-hidden rounded-[1.5rem] border border-gold/30 bg-sand px-6 py-7 shadow-soft sm:px-8">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(70% 90% at 85% 50%, rgba(240,138,36,0.3), transparent 62%), linear-gradient(120deg, #fff8ec 0%, #f7e8d0 60%, #f0d6b1 100%)",
                }}
              />
              <div className="relative z-10 max-w-[55%]">
                <h3 className="display-title text-[1.35rem] leading-tight text-maroon sm:text-[1.6rem]">
                  Our Pooja Ghee Range
                </h3>
                <p className="mt-2 text-[12.5px] font-semibold tracking-[0.04em] text-cocoa sm:text-[13px]">
                  Shuddh Satvik <span className="block text-[11px] font-bold tracking-[0.12em] text-maroon/80 uppercase">(Non-Edible)</span>
                </p>
                <Link
                  href="/shop?category=Puja%20Ghee"
                  className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-maroon px-5 py-2.5 text-[11px] font-bold tracking-[0.1em] text-cream uppercase transition-colors hover:bg-espresso"
                >
                  Shop Now
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
              <div className="pointer-events-none absolute top-1/2 right-4 z-10 h-[150px] w-[42%] -translate-y-1/2 sm:right-6 sm:h-[180px]">
                <div className="relative h-full w-full overflow-hidden rounded-2xl border border-gold/35 bg-ivory shadow-card">
                  <Image src={gheeImage} alt="Deepamrit Pure Pooja Ghee" fill sizes="(max-width: 1024px) 45vw, 220px" className="object-cover" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Four small steps                                                 */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-y border-gold/20 bg-ivory py-6 md:py-8">
        <div className="container-x relative">
          <div className="flex flex-col items-center gap-6 lg:flex-row lg:gap-8">
            <div className="flex shrink-0 items-center gap-4 lg:pr-6">
              <div className="text-center lg:text-left">
                <p className="display-title text-[1.25rem] leading-[1.2] text-maroon sm:text-[1.45rem]">
                  Four small steps,
                  <br />
                  one calm moment.
                </p>
              </div>
            </div>
            <div className="grid w-full grid-cols-2 gap-5 sm:grid-cols-4 lg:gap-4">
              {RITUAL.map((item, index) => (
                <div
                  key={item.step}
                  className={`flex flex-col items-center text-center ${index > 0 ? "lg:border-l lg:border-gold/25" : ""}`}
                >
                  <span className="relative flex h-16 w-16 items-center justify-center">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      width={736}
                      height={736}
                      sizes="64px"
                      className="h-full w-full object-contain drop-shadow-[0_8px_10px_rgba(43,23,14,0.18)]"
                    />
                  </span>
                  <span className="mt-2 font-display text-[12.5px] leading-tight text-espresso">{item.title}</span>
                  <span className="mt-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full border border-gold/50 bg-cream text-[9.5px] font-bold text-maroon">
                    {item.step}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Our Articles                                                     */}
      {/* ---------------------------------------------------------------- */}
      <section id="articles" className="bg-cream py-10 md:py-12">
        <div className="container-x">
          <div className="flex flex-col items-stretch gap-4 lg:flex-row">
            <Reveal className="lg:w-[250px] lg:shrink-0">
              <div className="flex h-full flex-col justify-center gap-3 rounded-[1.4rem] bg-maroon px-6 py-6 text-cream">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cream text-maroon">
                  <BookOpen className="h-5 w-5" aria-hidden />
                </span>
                <h2 className="display-title text-[1.4rem] leading-tight text-cream">Our Articles</h2>
                <p className="text-[12px] leading-relaxed text-cream/80">
                  Pooja Tips, Ritual Guides, Product Knowledge &amp; Devotional Insights
                </p>
                <Link
                  href="/articles"
                  className="mt-1 inline-flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.12em] text-butter uppercase transition-colors hover:text-cream"
                >
                  View All Articles
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </Reveal>

            <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-4">
              {ARTICLES.map((article, index) => (
                <Reveal key={article.slug} delay={index * 0.05} className="h-full">
                  <Link
                    href={`/articles#${article.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[1.2rem] border border-gold/25 bg-ivory shadow-[0_12px_28px_-24px_rgba(43,23,14,0.5)] transition-all duration-300 hover:-translate-y-1 hover:border-maroon/35 hover:shadow-card"
                  >
                    <span className="relative block aspect-[16/10] overflow-hidden bg-sand">
                      <Image
                        src={articleImages[index]}
                        alt={article.title}
                        fill
                        sizes="(max-width: 1024px) 45vw, 200px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </span>
                    <span className="flex flex-1 items-center px-3 py-3 text-center">
                      <span className="block w-full font-display text-[12px] leading-snug text-espresso transition-colors group-hover:text-maroon">
                        {article.title}
                      </span>
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Available on                                                     */}
      {/* ---------------------------------------------------------------- */}
      <section className="bg-cream pb-10 md:pb-12">
        <div className="container-x">
          <div className="flex flex-col items-center gap-4 rounded-[1.4rem] border border-gold/25 bg-ivory px-5 py-5 sm:px-7 lg:flex-row lg:gap-6">
            <p className="display-title shrink-0 text-center text-[1.15rem] leading-tight text-maroon sm:text-[1.3rem] lg:text-left">
              We are
              <br className="hidden lg:block" /> Available on
            </p>
            <div className="flex flex-1 flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:justify-between">
              {MARKETPLACES.map((brand) => (
                <div key={brand.name} className="flex flex-col items-center text-center">
                  <span className={brand.className}>{brand.name}</span>
                  {brand.soon && (
                    <span className="mt-0.5 text-[9.5px] leading-tight font-bold tracking-[0.04em] text-cocoa">
                      Coming Soon
                      {brand.sub ? <span className="block text-[8.5px] font-medium text-clay">({brand.sub})</span> : null}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Newsletter                                                       */}
      {/* ---------------------------------------------------------------- */}
      <section className="bg-cream pb-10 md:pb-12">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.6rem] bg-maroon px-6 py-7 shadow-soft sm:px-9">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(60% 100% at 12% 50%, rgba(240,138,36,0.35), transparent 62%), linear-gradient(120deg, #4a1216 0%, #6a1c1e 60%, #8a3020 100%)",
                }}
              />
              <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-40 opacity-30 sm:block">
                <div className="mandala absolute inset-0" />
              </div>
              <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-40 opacity-30 sm:block">
                <div className="mandala absolute inset-0" />
              </div>

              <div className="relative grid items-center gap-5 lg:grid-cols-[1fr_auto] lg:gap-10">
                <div className="flex items-center gap-4">
                  <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cream text-maroon sm:flex">
                    <Sparkles className="h-5 w-5" aria-hidden />
                  </span>
                  <div className="text-center sm:text-left">
                    <h2 className="display-title text-[1.35rem] leading-tight text-cream sm:text-[1.55rem]">
                      Subscribe to Our Newsletter
                    </h2>
                    <p className="mt-1 text-[12px] leading-relaxed text-cream/80 sm:text-[12.5px]">
                      Get latest offers, new product launches &amp; pooja tips.
                    </p>
                  </div>
                </div>

                <form onSubmit={submitNewsletter} className="w-full lg:w-auto">
                  <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center sm:rounded-full sm:bg-cream sm:p-1.5 lg:w-[430px]">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="Enter your email address"
                      className="min-w-0 flex-1 rounded-full border border-cream/30 bg-cream px-4 py-2.5 text-[13px] text-espresso outline-none placeholder:text-clay/70 sm:border-0 sm:bg-transparent"
                    />
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-butter px-5 py-2.5 text-[11.5px] font-bold tracking-[0.08em] text-maroon uppercase transition-colors hover:bg-gold hover:text-espresso disabled:opacity-60"
                    >
                      {status === "loading" ? "Sending..." : "Subscribe"}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </button>
                  </div>
                  {status === "done" && (
                    <p className="mt-2 text-center text-[11.5px] font-semibold text-butter sm:text-left">
                      Thank you! You are on the list.
                    </p>
                  )}
                  {status === "error" && (
                    <p className="mt-2 text-center text-[11.5px] font-semibold text-butter sm:text-left">
                      Something went wrong. Please try again.
                    </p>
                  )}
                </form>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Trust & FAQ                                                      */}
      {/* ---------------------------------------------------------------- */}
      <TrustBadges />

      <section className="relative overflow-hidden bg-cream pt-4 pb-12 md:pt-8 md:pb-16">
        <div className="pointer-events-none absolute top-12 -left-16 h-[15rem] w-[15rem] opacity-[0.13]">
          <div className="mandala mandala-soft absolute inset-0" />
        </div>
        <div className="pointer-events-none absolute -right-16 bottom-16 h-[15rem] w-[15rem] opacity-[0.13]">
          <div className="mandala mandala-soft absolute inset-0" />
        </div>

        <div className="container-x relative">
          <Reveal className="text-center">
            <h2 className="display-title text-[1.7rem] text-espresso sm:text-[2rem]">
              Asked often, <em className="text-gleam not-italic">answered simply.</em>
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-[12.5px] leading-relaxed text-clay sm:text-[13px]">
              Quick answers to common questions about our products and services.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="mx-auto mt-5 max-w-4xl space-y-2.5">
            {FAQS.map((faq) => (
              <details
                key={faq.q}
                className="faq-item group overflow-hidden rounded-xl border border-gold/45 bg-ivory/90 transition-colors hover:border-gold"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 px-4 py-3 text-left sm:px-5">
                  <span className="font-display text-[0.98rem] leading-snug font-semibold text-espresso transition-colors group-hover:text-maroon sm:text-[1.05rem]">
                    {faq.q}
                  </span>
                  <span className="faq-chevron flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-maroon transition-transform duration-300">
                    <ChevronDown className="h-4 w-4" aria-hidden />
                  </span>
                </summary>
                <p className="px-4 pb-3.5 text-[12.5px] leading-relaxed text-clay sm:px-5 sm:pr-12 sm:pb-4">{faq.a}</p>
              </details>
            ))}
          </Reveal>

          <Reveal delay={0.12} className="mx-auto mt-7 max-w-4xl">
            <div className="flex flex-col items-stretch gap-3 rounded-2xl border border-gold/50 bg-ivory/85 px-4 py-4 shadow-[0_16px_36px_-30px_rgba(43,23,14,0.55)] sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6">
              <div className="flex items-center justify-center gap-3 sm:justify-start">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-cream text-maroon">
                  <Headphones className="h-[18px] w-[18px]" aria-hidden />
                </span>
                <p className="font-display text-[1.02rem] leading-tight font-semibold text-maroon">
                  Need Help?
                  <span className="block text-[0.96rem]">We&apos;re Here for You.</span>
                </p>
              </div>

              {settings.contactPhone && (
                <>
                  <span className="hidden h-10 w-px bg-gold/35 sm:block" aria-hidden />
                  <a
                    href={`tel:${settings.contactPhone.replace(/\s+/g, "")}`}
                    className="flex items-center justify-center gap-2.5 rounded-xl border border-gold/30 bg-cream/70 px-3 py-2.5 transition-colors hover:border-gold sm:border-0 sm:bg-transparent sm:px-0 sm:py-0"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-maroon text-cream">
                      <Phone className="h-4 w-4" aria-hidden />
                    </span>
                    <span className="text-left">
                      <span className="block text-[13px] font-bold text-espresso">{settings.contactPhone}</span>
                      <span className="block text-[10px] leading-tight text-clay">(Call / WhatsApp Support)</span>
                    </span>
                  </a>
                </>
              )}

              <span className="hidden h-10 w-px bg-gold/35 sm:block" aria-hidden />
              <a
                href={`mailto:${settings.contactEmail}`}
                className="flex items-center justify-center gap-2.5 rounded-xl border border-gold/30 bg-cream/70 px-3 py-2.5 transition-colors hover:border-gold sm:border-0 sm:bg-transparent sm:px-0 sm:py-0"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-maroon text-cream">
                  <Mail className="h-4 w-4" aria-hidden />
                </span>
                <span className="text-left">
                  <span className="block text-[13px] font-bold text-espresso">{settings.contactEmail}</span>
                  <span className="block text-[10px] leading-tight text-clay">(Write to Us Anytime)</span>
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function BestsellerCard({ product, onAdd }: { product: Product; onAdd: () => void }) {
  const available = product.inStock && product.stock > 0;
  const off = discountPercent(product.price, product.mrp);
  const { rating } = ratingFor(product);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold/25 bg-ivory p-2.5 pb-3 shadow-[0_14px_30px_-24px_rgba(43,23,14,0.5)] transition-all duration-300 hover:-translate-y-1 hover:border-maroon/35 hover:shadow-card">
      <Link href={`/product/${product.slug}`} aria-label={`View ${product.name}`} className="relative block aspect-square overflow-hidden rounded-xl bg-sand">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 20vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {off > 0 && (
          <span className="absolute top-2 left-2 rounded-md bg-maroon/90 px-2 py-0.5 text-[9.5px] font-bold tracking-[0.08em] text-cream uppercase">
            {off}% off
          </span>
        )}
        {!available && (
          <span className="absolute top-2 right-2 rounded-md bg-espresso/90 px-2 py-0.5 text-[9.5px] font-bold tracking-[0.08em] text-cream uppercase">
            Sold out
          </span>
        )}
      </Link>

      <div className="mt-2.5 flex flex-1 flex-col px-1">
        <Link href={`/product/${product.slug}`}>
          <h3 className="line-clamp-2 font-display text-[12.5px] leading-snug text-espresso transition-colors group-hover:text-maroon sm:text-[13.5px]">
            {product.name}
          </h3>
        </Link>
        <div className="mt-1.5 flex items-center gap-1.5">
          <span className="inline-flex items-center gap-0.5 rounded bg-leaf/10 px-1.5 py-0.5 text-[10px] font-bold text-leaf">
            <Star className="h-2.5 w-2.5 fill-leaf" aria-hidden />
            {rating.toFixed(1)}
          </span>
          <span className="text-[10px] text-clay/80">{product.weight}</span>
        </div>
        <div className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5">
          <span className="text-[13px] font-bold text-espresso tabular-nums">{formatINR(product.price)}</span>
          {off > 0 && (
            <span className="text-[10.5px] text-clay/70 line-through tabular-nums">{formatINR(product.mrp)}</span>
          )}
        </div>
        <button
          type="button"
          onClick={onAdd}
          disabled={!available}
          className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg bg-maroon px-3 py-2 text-[10.5px] font-bold tracking-[0.1em] text-cream uppercase transition-colors hover:bg-saffron disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-maroon"
        >
          <ShoppingBag className="h-3 w-3" aria-hidden />
          {available ? "Add to Cart" : "Sold out"}
        </button>
      </div>
    </article>
  );
}
