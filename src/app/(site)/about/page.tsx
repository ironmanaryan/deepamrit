import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, HeartHandshake, Leaf, ShieldCheck, Sparkles } from "lucide-react";
import Reveal from "@/components/Reveal";
import TrustBadges from "@/components/TrustBadges";
import { getCatalog } from "@/lib/store";
import { pageMetadata } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata(
  "Our Story",
  "Deepamrit is a small Indian brand for daily puja essentials — pure Pooja Ghee, Til Oil, Cow Ghee Wicks, Bhimseni Camphor and premium Agarbatti. Read our story.",
);

const VALUES = [
  {
    icon: Leaf,
    title: "Pure",
    text: "Purity comes first. No blends, no shortcuts — only the real thing.",
  },
  {
    icon: ShieldCheck,
    title: "Authentic",
    text: "Made for everyday puja, chosen with the daily diya and aarti in mind.",
  },
  {
    icon: HeartHandshake,
    title: "Careful",
    text: "From filling to packing, we check everything ourselves so it reaches you fresh and clean.",
  },
];

const PRODUCT_NOTES: Record<string, string> = {
  "Puja Ghee": "Pure non-edible ghee for a clean, steady diya and havan.",
  "Puja Oil": "Pure sesame til oil for a steady, smoke-free diya flame.",
  Camphor: "Bhimseni camphor that burns away fully in the aarti plate.",
  Agarbatti: "Premium fragrance sticks for daily puja and a calm room.",
  Wicks: "Ready-to-use cow ghee wicks for an easy, even diya flame.",
};

function shortNote(product: { name: string; category: string }) {
  const base = PRODUCT_NOTES[product.category] ?? "Made and packed by us with care for daily puja.";
  if (/pack of/i.test(product.name)) {
    return `Value pack — ${base.charAt(0).toLowerCase()}${base.slice(1)}`;
  }
  return base;
}

export default async function AboutPage() {
  const { products, settings } = await getCatalog();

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
          <h1 className="display-title mx-auto mt-4 max-w-3xl text-[1.9rem] text-espresso sm:text-[2.4rem] lg:text-[2.8rem]">
            Started with one diya. <em className="text-gleam not-italic">Now at your door.</em>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-clay sm:text-base">
            Deepamrit is a small, family-run Indian brand. We make only the puja essentials every home needs —
            pure, honest and packed with care.
          </p>
        </div>
      </section>

      {/* Collection image */}
      <section className="relative overflow-hidden bg-cream py-10 md:py-14">
        <div className="pointer-events-none absolute top-1/2 left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-saffron/12 blur-3xl" />
        <div className="container-x relative">
          <Reveal className="relative mx-auto w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[440px]">
            <div className="pointer-events-none absolute top-1/2 left-1/2 h-[108%] w-[108%] -translate-x-1/2 -translate-y-1/2">
              <div className="mandala absolute inset-0" />
            </div>
            <Image
              src="/images/hero-collection.webp"
              alt="Deepamrit complete sacred pooja collection — pooja ghee, pooja til oil, Bhimseni camphor, agarbatti, dhoop sticks, dhoop cones and ghee wicks"
              width={1335}
              height={1178}
              sizes="(max-width: 640px) 80vw, 440px"
              className="relative z-10 h-auto w-full drop-shadow-[0_22px_28px_rgba(43,23,14,0.2)]"
            />
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="relative overflow-hidden bg-ivory py-16 md:py-24">
        <div className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 opacity-35">
          <div className="mandala absolute inset-0" />
        </div>
        <div className="container-x relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Why Deepamrit?</p>
            <h2 className="display-title mt-3 text-[1.65rem] text-espresso sm:text-[2rem]">
              What goes into your puja should be <em className="text-gleam not-italic">pure.</em>
            </h2>
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-clay">
              <p>
                Every home has its own small ritual. A diya lit before tea. Two quiet minutes in front of the mandir.
                The soft smell of agarbatti and camphor that settles over the whole house in the evening. These seem
                like small things, but our days are built around them.
              </p>
              <p>
                We started Deepamrit with a simple question: if we light a diya every day, why not use ghee and oil
                that are actually pure? We could not find a brand we fully trusted, so we made our own.
              </p>
              <p>
                So we kept the range small. Just Pooja Ghee, Til Oil, Cow Ghee Wicks, Bhimseni Camphor and premium
                Agarbatti — the few things a puja at home really needs. No fifty-product catalogue, no big claims.
                Only products we use ourselves.
              </p>
              <p>
                Every jar, bottle and pouch is filled, checked and packed by us. We are not a big company, and we do
                not pretend to be. We are a small Indian brand that cares about your daily puja — pure, authentic
                and carefully packed.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:pt-10">
            <div className="relative overflow-hidden rounded-[2rem] bg-espresso p-8 text-cream shadow-soft sm:p-10">
              <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 opacity-40">
                <div className="mandala absolute inset-0" />
              </div>
              <div className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-cream/[0.06]">
                  <Sparkles className="h-5 w-5 text-flame" aria-hidden />
                </div>
                <p className="mt-7 font-display text-[1.3rem] leading-[1.35] font-medium text-cream italic sm:text-[1.5rem]">
                  &ldquo;A small mandir or a big one, the diya should be pure. The rest, your devotion takes care
                  of.&rdquo;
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
                <div
                  key={value.title}
                  className="rounded-2xl border border-espresso/8 bg-cream/70 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-card"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-saffron/10 text-saffron">
                    <value.icon className="h-4 w-4" aria-hidden />
                  </span>
                  <h3 className="mt-3 font-display text-[1.05rem] leading-none text-espresso">{value.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-clay">{value.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* What we make */}
      <section className="relative overflow-hidden bg-cream py-16 md:py-24">
        <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-saffron/8 blur-3xl" />
        <div className="container-x relative">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow eyebrow-center justify-center">What we make</p>
            <h2 className="display-title mt-3 text-[1.65rem] text-espresso sm:text-[2rem] lg:text-[2.3rem]">
              A small range, <em className="text-gleam not-italic">made with one standard.</em>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[13.5px] leading-relaxed text-clay">
              Every product we sell, at a glance. Each one is made for daily puja and packed by us with care. Tap
              any item to see its full details.
            </p>
          </Reveal>

          {products.length > 0 && (
            <div className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:mt-12 lg:gap-4">
              {products.map((product, index) => (
                <Reveal key={product.id} delay={Math.min(index, 8) * 0.04}>
                  <Link
                    href={`/product/${product.slug}`}
                    className="group flex items-center gap-4 rounded-2xl border border-espresso/8 bg-ivory/80 p-3 pr-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/45 hover:bg-ivory hover:shadow-card"
                  >
                    <span className="relative h-[68px] w-[68px] shrink-0 overflow-hidden rounded-xl border border-gold/20 bg-sand">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="68px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-[1.02rem] leading-tight text-espresso">
                        {product.name}
                      </span>
                      <span className="mt-1 block text-[11.5px] leading-snug text-clay">
                        {shortNote(product)}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-clay/60 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-saffron"
                      aria-hidden
                    />
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Registrations & recognition */}
      <TrustBadges />

      {/* CTA */}
      <section className="bg-cream py-16 md:py-24">
        <div className="container-x">
          <Reveal className="flex flex-col items-center justify-between gap-6 rounded-[2rem] border border-gold/25 bg-sand px-6 py-10 text-center sm:px-10 md:flex-row md:text-left">
            <div>
              <h2 className="display-title text-[1.55rem] text-espresso sm:text-[1.9rem]">
                Ready to shop <em className="text-gleam not-italic">pure puja essentials?</em>
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-clay">
                Visit the shop, or write to us at{" "}
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="font-semibold text-espresso underline-offset-4 hover:underline"
                >
                  {settings.contactEmail}
                </a>
                .
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap justify-center gap-3">
              <Link href="/shop" className="btn btn-primary shine shadow-glow">
                Shop all products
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
