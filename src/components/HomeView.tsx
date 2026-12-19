"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Flame,
  HeartHandshake,
  Leaf,
  PackageCheck,
  Plus,
  Sparkles,
  Truck,
} from "lucide-react";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";
import { formatINR } from "@/lib/format";
import type { Product, Settings } from "@/lib/types";

type HomeViewProps = {
  products: Product[];
  settings: Settings;
};

const STRIP_ITEMS = [
  "Shudh desi ghee",
  "Asli til ka tel",
  "Halki lavender dhoop",
  "Bhimseni kapoor",
  "Cash on Delivery",
  "₹499 se upar free delivery",
];

const PILLARS = [
  { icon: Flame, title: "Shudh", text: "Bina milawat, bina shortcut." },
  { icon: Leaf, title: "Satvik", text: "Roz ki puja ke liye banaya gaya." },
  { icon: HeartHandshake, title: "Pavitra", text: "Aise pack kiya, jaise ghar ke liye." },
];

const PROMISES = [
  {
    icon: Leaf,
    title: "Ghee me milawat nahi",
    text: "Shudh desi ghee hi jar me bharte hain. Na koi mix, na koi bahana.",
  },
  {
    icon: Flame,
    title: "Kapoor poora jal jata hai",
    text: "Bhimseni kapoor aakhri rakh tak jalta hai. Thali me kuch bacha nahi rehta.",
  },
  {
    icon: Sparkles,
    title: "Halki khushbu, kam dhua",
    text: "Lavender dhoop tez nahi hai — bas itni ki poora kamra shaant ho jaye.",
  },
  {
    icon: PackageCheck,
    title: "Packing jaise apne liye",
    text: "Har jar aur pouch achhe se band. Raaste me kuch leak nahi, kuch toota nahi.",
  },
];

const THOUGHTS = [
  {
    title: "Diya jalane se pehle",
    quote: "Haath dho lo, mann halka karo. Diya jalana ek kaam nahi, din ki shuruaat hai.",
    note: "Subah ka pehla diya — ek minute ki baat hai, par poore din ka mahaul badal deta hai.",
  },
  {
    title: "Shaam ki dhoop",
    quote: "Dhoop tez nahi, bas itni ho ki kamre ko shaant kar de.",
    note: "Aarti se pehle lavender dhoop jalao. Poore ghar me ek halki si mehak reh jaati hai.",
  },
  {
    title: "Aarti ke baad",
    quote: "Kapoor poora jal jaye, to mann me bhi ek saaf-pan sa aa jata hai.",
    note: "Thoda sa Bhimseni kapoor kaafi hai. Na rakh, na dhua — bas shaanti.",
  },
];

const FAQS = [
  {
    q: "Kya Pooja Til Oil khane ke liye hai?",
    a: "Nahi. Pooja Til Oil sirf diya aur puja ke liye hai. Ise khana nahi chahiye.",
  },
  {
    q: "Samaan ko kaise store karein?",
    a: "Ghee aur til oil ko thandi, sookhi jagah par dhoop se door rakhein. Kapoor aur dhoop sticks ko unke band pouch ya jar me, garmi aur aag se door rakhein.",
  },
  {
    q: "Delivery me kitna time lagta hai?",
    a: "Order 1–2 working days me dispatch ho jata hai. Delivery PIN code ke hisaab se 3–7 din me pahunch jaati hai.",
  },
  {
    q: "Payment kaise hota hai?",
    a: "Cash on Delivery hai. Samaan ghar aane par doorstep par hi pay karna hai.",
  },
  {
    q: "Bulk ya festival ke liye order lete ho?",
    a: "Haan. Function, gifting ya bulk order ke liye WhatsApp ya contact page se message karein. Hum jaldi reply karte hain.",
  },
];

export default function HomeView({ products, settings }: HomeViewProps) {
  const reduce = useReducedMotion();

  const heroProduct =
    products.find((p) => p.slug === "pure-pooja-ghee") ?? products.find((p) => p.featured) ?? products[0] ?? null;
  const tilOil = products.find((p) => p.slug === "pooja-til-oil") ?? products[1] ?? null;
  const camphor = products.find((p) => p.slug === "bhimseni-camphor") ?? products[2] ?? null;
  const storyMain =
    products.find((p) => p.slug === "lavender-dhoop-stick") ?? products.find((p) => p.id !== heroProduct?.id) ?? products[0] ?? null;
  const storySmall =
    products.find((p) => p.slug === "pooja-til-oil") ?? products.find((p) => p.id !== storyMain?.id) ?? null;

  const featured = products.filter((p) => p.featured);
  const collection = (featured.length > 0 ? featured : products).slice(0, 8);

  const fadeUp = {
    hidden: { opacity: 0, y: 26 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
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

        <div className="container-x relative grid items-center gap-14 pt-12 pb-20 lg:grid-cols-[1.04fr_0.96fr] lg:gap-8 lg:pt-16 lg:pb-28">
          {/* Copy */}
          <motion.div
            initial={reduce ? false : "hidden"}
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } } }}
            className="relative z-10 text-center lg:text-left"
          >
            <motion.div variants={fadeUp} className="flex justify-center lg:justify-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-saffron/20 bg-ivory/85 px-4 py-2 text-[10.5px] font-bold tracking-[0.2em] text-saffron uppercase shadow-sm backdrop-blur-sm">
                <Flame className="h-3.5 w-3.5" aria-hidden />
                {settings.heroEyebrow}
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="display-title mt-6 text-[3.15rem] leading-[0.95] text-espresso sm:text-[4.3rem] lg:text-[4.6rem] xl:text-[5.4rem]"
            >
              {settings.heroTitle}{" "}
              <span className="relative inline-block text-saffron italic">
                {settings.heroHighlight}
                <svg
                  className="absolute -bottom-2 left-0 h-3 w-full text-gold/70"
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
              className="mx-auto mt-7 max-w-xl text-[15px] leading-relaxed text-clay sm:text-base lg:mx-0"
            >
              {settings.heroText}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link href="/shop" className="btn btn-primary">
                Samaan dekho
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/about" className="btn btn-outline">
                Hamari kahani
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[12px] font-medium text-clay lg:justify-start"
            >
              <span className="inline-flex items-center gap-2">
                <Leaf className="h-4 w-4 text-saffron" aria-hidden />
                100% Satvik
              </span>
              <span className="inline-flex items-center gap-2">
                <Flame className="h-4 w-4 text-saffron" aria-hidden />
                Made with devotion
              </span>
              <span className="inline-flex items-center gap-2">
                <Truck className="h-4 w-4 text-saffron" aria-hidden />
                COD across India
              </span>
            </motion.div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[520px]"
          >
            <div className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(240,138,36,0.3),rgba(240,138,36,0)_65%)] blur-2xl" />
            <div className="pointer-events-none absolute top-1/2 left-1/2 h-[112%] w-[112%] -translate-x-1/2 -translate-y-1/2">
              <div className="mandala absolute inset-0" />
            </div>

            {/* Arch image */}
            <div className="relative mx-auto w-[72%] max-w-[350px] sm:w-[74%]">
              <div className="arch relative aspect-[4/5] overflow-hidden border-[6px] border-ivory bg-sand shadow-soft">
                {heroProduct ? (
                  <Image
                    src={heroProduct.image}
                    alt={heroProduct.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 70vw, 350px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-sand">
                    <Image src="/images/logo-mark.png" alt="Deepamrit" width={128} height={128} className="h-24 w-24" />
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-espresso/60 via-espresso/10 to-transparent" />
                {heroProduct && (
                  <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-white/25 bg-espresso/55 px-4 py-2 text-[9.5px] font-semibold tracking-[0.16em] whitespace-nowrap text-cream uppercase backdrop-blur-md">
                    {heroProduct.name} • {heroProduct.weight}
                  </div>
                )}
              </div>
            </div>

            {/* Rotating seal */}
            <div className="absolute -top-1 right-0 z-20 h-20 w-20 rounded-full border border-gold/35 bg-ivory shadow-card sm:h-24 sm:w-24">
              <motion.div
                className="absolute inset-0"
                animate={reduce ? undefined : { rotate: 360 }}
                transition={reduce ? undefined : { repeat: Infinity, ease: "linear", duration: 30 }}
              >
                <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
                  <defs>
                    <path id="seal-circle" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" />
                  </defs>
                  <text
                    fill="#2b170e"
                    style={{ fontSize: "8px", fontWeight: 600, letterSpacing: "1.7px" }}
                  >
                    <textPath href="#seal-circle" startOffset="0">
                      SHUDH • SATVIK • PAVITRA •
                    </textPath>
                  </text>
                </svg>
              </motion.div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Flame className="h-6 w-6 text-saffron" aria-hidden />
              </div>
            </div>

            {/* Floating product cards */}
            {tilOil && (
              <Link
                href={`/product/${tilOil.slug}`}
                className="floaty absolute top-[19%] left-0 z-20 flex w-[148px] items-center gap-2.5 rounded-2xl border border-white/70 bg-ivory/95 p-2.5 shadow-card backdrop-blur-sm transition-transform duration-300 hover:scale-[1.04] sm:w-[176px] sm:gap-3 sm:p-3"
              >
                <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-gold/30 bg-sand sm:h-14 sm:w-14">
                  <Image src={tilOil.image} alt="" fill sizes="56px" className="object-cover" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[8.5px] font-bold tracking-[0.16em] text-saffron uppercase">
                    Daily ritual
                  </span>
                  <span className="mt-0.5 block font-display text-[1rem] leading-[1.05] font-semibold text-espresso sm:text-[1.1rem]">
                    {tilOil.name}
                  </span>
                  <span className="mt-0.5 block text-[11px] font-semibold text-clay">{formatINR(tilOil.price)}</span>
                </span>
              </Link>
            )}

            {camphor && (
              <Link
                href={`/product/${camphor.slug}`}
                className="floaty-slow absolute right-0 bottom-[9%] z-20 flex w-[148px] items-center gap-2.5 rounded-2xl border border-white/70 bg-ivory/95 p-2.5 shadow-card backdrop-blur-sm transition-transform duration-300 hover:scale-[1.04] sm:w-[176px] sm:gap-3 sm:p-3"
              >
                <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-gold/30 bg-sand sm:h-14 sm:w-14">
                  <Image src={camphor.image} alt="" fill sizes="56px" className="object-cover" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[8.5px] font-bold tracking-[0.16em] text-saffron uppercase">
                    Aarti essential
                  </span>
                  <span className="mt-0.5 block font-display text-[1rem] leading-[1.05] font-semibold text-espresso sm:text-[1.1rem]">
                    {camphor.name}
                  </span>
                  <span className="mt-0.5 block text-[11px] font-semibold text-clay">{formatINR(camphor.price)}</span>
                </span>
              </Link>
            )}
          </motion.div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Value marquee                                                    */}
      {/* ---------------------------------------------------------------- */}
      <div className="marquee border-y border-gold/20 bg-espresso py-4 text-cream [--marquee-duration:36s]">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="marquee-group" aria-hidden={copy === 1 || undefined}>
              {STRIP_ITEMS.map((item) => (
                <span key={item} className="flex items-center gap-8 px-8">
                  <span className="font-display text-2xl font-medium whitespace-nowrap italic sm:text-[1.75rem]">
                    {item}
                  </span>
                  <Flame className="h-4 w-4 shrink-0 text-flame" aria-hidden />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* Collection                                                       */}
      {/* ---------------------------------------------------------------- */}
      <section id="collection" className="section-pad relative bg-cream">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">Puja ka saaman</p>
              <h2 className="display-title mt-4 text-[2.6rem] text-espresso sm:text-5xl lg:text-[3.6rem]">
                Ghee se aarti tak, <em className="text-saffron">sab kuch shudh.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="max-w-sm md:text-right">
              <p className="text-sm leading-relaxed text-clay">
                Chaar hi cheezein hain, kyunki roz ki puja me isse zyada chahiye bhi nahi. Shudh ghee, til oil,
                lavender dhoop aur Bhimseni kapoor — sab ghar ke mandir ke liye chun kar rakhe hain.
              </p>
              <Link
                href="/shop"
                className="link-underline mt-4 text-[12px] font-bold tracking-[0.14em] text-espresso uppercase hover:text-saffron"
              >
                Saara saaman dekho
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </Reveal>
          </div>

          {collection.length > 0 ? (
            <div className="mt-12 grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-x-6">
              {collection.map((product, index) => (
                <Reveal key={product.id} delay={index * 0.08} className="h-full">
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-3xl border border-dashed border-espresso/15 bg-ivory px-6 py-16 text-center">
              <p className="font-display text-3xl font-semibold text-espresso">Naya saaman jald aa raha hai.</p>
              <p className="mt-2 text-sm text-clay">Thoda time baad phir dekh lena.</p>
            </div>
          )}

          <Reveal className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[11px] font-semibold tracking-[0.16em] text-clay uppercase">
            <span className="inline-flex items-center gap-2">
              <Truck className="h-4 w-4 text-saffron" aria-hidden />
              Free shipping above {formatINR(settings.freeShippingAbove)}
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-gold sm:block" />
            <span>Cash on delivery</span>
            <span className="hidden h-1 w-1 rounded-full bg-gold sm:block" />
            <span>Achhe se sealed packing</span>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Shloka                                                           */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative overflow-hidden border-y border-gold/25 bg-sand py-12 md:py-16">
        <div className="pointer-events-none absolute -top-20 -right-16 h-72 w-72 opacity-40">
          <div className="mandala absolute inset-0" />
        </div>
        <div className="pointer-events-none absolute -bottom-20 -left-16 h-72 w-72 opacity-40">
          <div className="mandala absolute inset-0" />
        </div>
        <Reveal className="container-x relative text-center">
          <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-ivory text-saffron shadow-sm">
            <Flame className="h-5 w-5" aria-hidden />
          </span>
          <p className="mt-5 font-display text-[1.9rem] leading-[1.55] font-medium text-espresso sm:text-[2.45rem]">
            शुभं करोति कल्याणं आरोग्यं धनसंपदा।
            <br />
            शत्रुबुद्धिविनाशाय दीपज्योतिर्नमोऽस्तु ते॥
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-clay italic">
            &ldquo;He jalte hue diye, tumhe pranaam. Tum kalyan, arogya aur dhan dete ho, aur agyaan ka andhera
            door karte ho.&rdquo;
          </p>
          <p className="mt-4 text-[10.5px] font-semibold tracking-[0.22em] text-saffron uppercase">
            Deepa Shloka • Skanda Purana
          </p>
        </Reveal>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Story                                                            */}
      {/* ---------------------------------------------------------------- */}
      <section className="section-pad relative overflow-hidden bg-ivory">
        <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-saffron/8 blur-3xl" />
        <div className="container-x relative grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative mx-auto w-full max-w-[480px]">
            {storyMain ? (
              <>
                <div className="relative w-[80%] sm:ml-6">
                  <div className="arch absolute -inset-3 border border-gold/45" aria-hidden />
                  <div className="arch relative aspect-[4/5] overflow-hidden bg-sand shadow-soft">
                    <Image
                      src={storyMain.image}
                      alt={storyMain.name}
                      fill
                      sizes="(max-width: 1024px) 70vw, 360px"
                      className="object-cover"
                    />
                  </div>
                </div>
                {storySmall && (
                  <div className="absolute right-0 bottom-6 aspect-[4/5] w-[40%] max-w-[190px] overflow-hidden rounded-[1.6rem] border-[5px] border-ivory bg-sand shadow-card">
                    <Image
                      src={storySmall.image}
                      alt={storySmall.name}
                      fill
                      sizes="190px"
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
            <div className="absolute top-6 left-0 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-gold/30 bg-espresso text-cream shadow-card sm:left-1">
              <span className="font-display text-[1.55rem] leading-none italic">शुद्ध</span>
              <span className="mt-1 text-[8px] font-semibold tracking-[0.24em] text-gold uppercase">Shudh</span>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow">Hamari kahani</p>
              <h2 className="display-title mt-4 text-[2.6rem] text-espresso sm:text-5xl lg:text-[3.5rem]">
                Ek diye se shuru hui <em className="text-saffron">Deepamrit ki kahani.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-6 text-[15px] leading-relaxed text-clay">
                Deepamrit kisi bade office me nahi, ek chhote se ghar ke mandir ke saamne baith kar socha gaya tha.
                Humne bas itna poocha — jab roz diya jalana hi hai, to ghee shudh kyun na ho?
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-clay">
                Isliye humne sirf wahi cheezein rakhi jo khud ghar me use karte hain. Na 50 products ki line, na
                bade-bade claims. Bas ghee, til oil, dhoop aur kapoor — jo puja me sach me kaam aate hain.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {PILLARS.map((pillar, index) => (
                <Reveal key={pillar.title} delay={0.12 + index * 0.07}>
                  <div className="h-full rounded-2xl border border-espresso/8 bg-cream/80 p-4 transition-colors duration-300 hover:border-gold/40">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-saffron/10 text-saffron">
                      <pillar.icon className="h-4 w-4" aria-hidden />
                    </span>
                    <h3 className="mt-3 font-display text-xl leading-none font-semibold text-espresso">{pillar.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-clay">{pillar.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <Link href="/about" className="btn btn-outline mt-8">
                Poori kahani padho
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
            <p className="eyebrow eyebrow-center justify-center text-gold">Deepamrit ka waada</p>
            <h2 className="display-title mt-4 text-[2.6rem] text-cream sm:text-5xl lg:text-[3.5rem]">
              Na milawat. <em className="text-flame">Na bahaane.</em>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-cream/65 sm:text-[15px]">
              Hum 50 tarah ka saaman nahi banate. Jo banate hain, uske peeche khade rehte hain — chaar cheezein,
              poori imaandari se.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
            {PROMISES.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08} className="h-full">
                <div className="group relative flex h-full flex-col rounded-[1.75rem] border border-cream/10 bg-cream/[0.045] p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/35 hover:bg-cream/[0.075]">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/25 bg-espresso/60 text-flame transition-colors duration-500 group-hover:border-flame/50">
                      <item.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="font-display text-2xl text-gold/45 italic">0{index + 1}</span>
                  </div>
                  <h3 className="mt-7 font-display text-[1.6rem] leading-[1.08] font-semibold text-cream">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-cream/60">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Puja ghar ki baatein                                             */}
      {/* ---------------------------------------------------------------- */}
      <section className="section-pad relative bg-cream">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow eyebrow-center justify-center">Roz ki puja</p>
            <h2 className="display-title mt-4 text-[2.6rem] text-espresso sm:text-5xl">
              Puja ghar ki chhoti si <em className="text-saffron">baatein.</em>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-clay sm:text-[15px]">
              Kuch baatein jo humne apne ghar ke mandir se seekhi hain. Shayad aapke kaam bhi aayein.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {THOUGHTS.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.09} className="h-full">
                <article className="relative flex h-full flex-col rounded-[1.75rem] border border-gold/25 bg-ivory p-6 shadow-[0_18px_45px_-34px_rgba(43,23,14,0.45)] sm:p-7">
                  <span className="font-display text-[2.4rem] leading-none text-gold/70">&ldquo;</span>
                  <p className="mt-1 font-display text-[1.2rem] leading-snug font-medium text-espresso italic sm:text-[1.3rem]">
                    {item.quote}
                  </p>
                  <div className="mt-auto pt-6">
                    <span className="block h-px w-8 bg-gold/60" />
                    <h3 className="mt-3 font-display text-[1.4rem] leading-none font-semibold text-espresso">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-clay">{item.note}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* CTA                                                              */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.25rem] border border-gold/25 bg-sand px-6 py-16 text-center sm:rounded-[2.75rem] sm:px-12 md:py-20">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(255,250,242,0.85),transparent_70%)]" />
              <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 opacity-50">
                <div className="mandala absolute inset-0" />
              </div>
              <div className="pointer-events-none absolute -right-24 -bottom-28 h-80 w-80 opacity-50">
                <div className="mandala absolute inset-0" />
              </div>

              <div className="relative mx-auto max-w-2xl">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold/30 bg-ivory shadow-card">
                  <Image src="/images/logo-mark.png" alt="" width={128} height={128} className="h-11 w-11" />
                </div>
                <p className="eyebrow eyebrow-center mt-6 justify-center">Aaj se shuru karo</p>
                <h2 className="display-title mt-4 text-[2.5rem] text-espresso sm:text-5xl lg:text-[3.7rem]">
                  Jaise ghar ka diya, <em className="text-saffron">waisa hi shudh.</em>
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-clay sm:text-[15px]">
                  Apni puja ka saaman aaj hi ghar mangao. Cash on delivery bhi hai, aur ₹499 se upar delivery free.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Link href="/shop" className="btn btn-primary">
                    Samaan dekho
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                  <Link href="/contact" className="btn btn-outline">
                    Baat karein
                  </Link>
                </div>
                {settings.freeShippingAbove > 0 && (
                  <p className="mt-5 text-[10.5px] font-semibold tracking-[0.16em] text-clay uppercase">
                    Free shipping on orders above {formatINR(settings.freeShippingAbove)}
                  </p>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* FAQ                                                              */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative bg-cream pb-20 md:pb-28">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Aapke sawaal</p>
            <h2 className="display-title mt-4 text-[2.6rem] text-espresso sm:text-5xl">
              Sawaal aapke, <em className="text-saffron">jawaab hamare.</em>
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-clay">
              Jo log sabse zyada poochte hain, unke jawaab yahan hain. Fir bhi kuch poochna ho, to WhatsApp par
              message kar do — hum seedha reply karte hain.
            </p>
            <Link href="/contact" className="btn btn-outline btn-sm mt-6">
              Kuch bhi poochho
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="divide-y divide-espresso/10 border-y border-espresso/10">
              {FAQS.map((faq) => (
                <details key={faq.q} className="faq-item group py-5">
                  <summary className="flex items-center justify-between gap-5 text-left">
                    <span className="font-display text-[1.35rem] leading-snug font-semibold text-espresso transition-colors group-hover:text-saffron sm:text-[1.5rem]">
                      {faq.q}
                    </span>
                    <span className="faq-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-espresso/15 text-espresso transition-all duration-300">
                      <Plus className="h-4 w-4" aria-hidden />
                    </span>
                  </summary>
                  <p className="max-w-2xl pt-3 pr-10 text-sm leading-relaxed text-clay">{faq.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
