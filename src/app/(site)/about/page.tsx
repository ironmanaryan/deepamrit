import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Flame, HeartHandshake, Leaf, Sparkles } from "lucide-react";
import Reveal from "@/components/Reveal";
import { getCatalog } from "@/lib/store";
import { pageMetadata } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata(
  "Our Story",
  "Deepamrit began with a simple belief: the things we offer in our puja should be as pure as the intention behind them. Read our story.",
);

const VALUES = [
  {
    icon: Leaf,
    title: "Shudh",
    text: "We choose ingredients for their purity, not for shortcuts. What you offer should feel whole.",
  },
  {
    icon: Flame,
    title: "Satvik",
    text: "Our essentials are made for sacred daily rituals — calm, clean and rooted in tradition.",
  },
  {
    icon: HeartHandshake,
    title: "Pavitra",
    text: "From prep to packing, everything is handled with care so it reaches you fresh and pure.",
  },
];

export default async function AboutPage() {
  const { products, settings } = await getCatalog();
  const ghee = products.find((p) => p.slug === "pure-pooja-ghee") ?? products[0] ?? null;
  const dhoop = products.find((p) => p.slug === "lavender-dhoop-stick") ?? products[1] ?? products[0] ?? null;
  const camphor = products.find((p) => p.slug === "bhimseni-camphor") ?? products[2] ?? products[0] ?? null;
  const frames = [
    { product: ghee, label: "For the daily deep" },
    { product: dhoop, label: "For a calmer room" },
    { product: camphor, label: "For the final aarti" },
  ].filter((frame) => frame.product);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-cream pt-12 pb-8 md:pt-20">
        <div className="pointer-events-none absolute -top-28 left-1/2 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-saffron/10 blur-3xl" />
        <div className="container-x relative text-center">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-2 text-[11px] font-medium tracking-[0.08em] text-clay uppercase"
          >
            <Link href="/" className="transition-colors hover:text-saffron">
              Home
            </Link>
            <span className="text-clay/40">/</span>
            <span className="text-espresso">Our Story</span>
          </nav>
          <p className="eyebrow eyebrow-center mt-7 justify-center">Our story</p>
          <h1 className="display-title mx-auto mt-4 max-w-4xl text-[2.9rem] text-espresso sm:text-6xl lg:text-[4.6rem]">
            Born from a diya. <em className="text-saffron">Built on devotion.</em>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-clay sm:text-base">
            Deepamrit is a small, heartfelt collection of puja essentials. We make a few things, and we make them
            with care — so every ritual at your home feels pure, calm and complete.
          </p>
        </div>
      </section>

      {/* Image triptych */}
      <section className="relative overflow-hidden bg-cream py-12 md:py-16">
        <div className="container-x">
          <div className="grid grid-cols-3 gap-3 sm:gap-5 lg:gap-8">
            {frames.map((frame, index) => (
              <Reveal
                key={frame.product!.id}
                delay={index * 0.1}
                className={index === 1 ? "md:mt-14" : index === 2 ? "md:mt-5" : ""}
              >
                <div className="arch relative aspect-[3/4] overflow-hidden border-[5px] border-ivory bg-sand shadow-soft transition-transform duration-500 hover:-translate-y-1.5">
                  <Image
                    src={frame.product!.image}
                    alt={frame.product!.name}
                    fill
                    sizes="(max-width: 768px) 32vw, 28vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-3 text-center text-[10px] font-semibold tracking-[0.16em] text-clay uppercase sm:text-[11px]">
                  {frame.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="relative overflow-hidden bg-ivory py-16 md:py-24">
        <div className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 opacity-35">
          <div className="mandala absolute inset-0" />
        </div>
        <div className="container-x relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Why Deepamrit</p>
            <h2 className="display-title mt-4 text-[2.5rem] text-espresso sm:text-5xl">
              The things we offer should be as pure as the <em className="text-saffron">intention.</em>
            </h2>
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-clay">
              <p>
                Every home has its own little ritual. A diya lit before the first cup of tea. A few minutes of quiet
                in front of the altar. The soft fragrance of dhoop drifting through the room at dusk. These are small
                moments, but they hold our days together.
              </p>
              <p>
                Deepamrit began with a simple belief: the things we use in these moments should be as pure as the
                intention behind them. A clean-burning diya. Ghee that glows warm and steady. Camphor that dissolves
                completely, leaving only stillness. Dhoop whose fragrance helps the mind settle.
              </p>
              <p>
                So we kept our collection small and intentional. Four daily essentials — Pure Pooja Ghee, Pooja Til
                Oil, Lavender Dhoop Sticks and Bhimseni Camphor — each chosen for purity, aroma and a quiet sense of
                devotion.
              </p>
              <p>
                We do not claim to be more than this: a small Indian brand that cares about your rituals. Shudh.
                Satvik. Pavitra. That is the promise we carry into every batch.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:pt-10">
            <div className="relative overflow-hidden rounded-[2rem] bg-espresso p-8 text-cream shadow-soft sm:p-10">
              <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 opacity-40">
                <div className="mandala absolute inset-0" />
              </div>
              <div className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-cream/[0.06]">
                  <Sparkles className="h-5 w-5 text-flame" aria-hidden />
                </div>
                <p className="mt-8 font-display text-[2rem] leading-[1.15] font-medium text-cream italic sm:text-[2.35rem]">
                  “One clean flame. One calming fragrance. One sincere prayer. That is enough to make a home feel
                  sacred.”
                </p>
                <div className="mt-8 flex items-center gap-3">
                  <span className="h-px w-10 bg-gold/60" />
                  <span className="text-[10.5px] font-semibold tracking-[0.2em] text-gold uppercase">
                    The Deepamrit promise
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {VALUES.map((value) => (
                <div key={value.title} className="rounded-2xl border border-espresso/8 bg-cream/70 p-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-saffron/10 text-saffron">
                    <value.icon className="h-4 w-4" aria-hidden />
                  </span>
                  <h3 className="mt-3 font-display text-xl leading-none font-semibold text-espresso">{value.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-clay">{value.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Shloka */}
      <section className="relative overflow-hidden bg-espresso py-16 text-center text-cream md:py-20">
        <div className="pointer-events-none absolute top-1/2 left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 opacity-25">
          <div className="mandala absolute inset-0" />
        </div>
        <Reveal className="container-x relative">
          <Flame className="mx-auto h-7 w-7 text-flame" aria-hidden />
          <p className="mt-5 font-display text-[2.4rem] leading-tight font-medium text-cream sm:text-5xl">
            तमसो मा ज्योतिर्गमय
          </p>
          <p className="mt-3 font-display text-xl text-cream/65 italic sm:text-2xl">
            From darkness, lead me to light.
          </p>
          <p className="mt-5 text-[10.5px] font-semibold tracking-[0.22em] text-gold uppercase">
            Bṛhadāraṇyaka Upaniṣad • 1.3.28
          </p>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="bg-cream py-16 md:py-24">
        <div className="container-x">
          <Reveal className="flex flex-col items-center justify-between gap-6 rounded-[2rem] border border-gold/25 bg-sand px-6 py-10 text-center sm:px-10 md:flex-row md:text-left">
            <div>
              <h2 className="display-title text-[2.3rem] text-espresso sm:text-4xl">
                Bring home a little <em className="text-saffron">devotion.</em>
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-clay">
                Explore the Deepamrit collection, or write to us at{" "}
                <a href={`mailto:${settings.contactEmail}`} className="font-semibold text-espresso underline-offset-4 hover:underline">
                  {settings.contactEmail}
                </a>
                .
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap justify-center gap-3">
              <Link href="/shop" className="btn btn-primary">
                Shop the collection
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Contact us
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
