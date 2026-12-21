import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Flame, HeartHandshake, Sparkles } from "lucide-react";
import Reveal from "@/components/Reveal";
import TrustBadges from "@/components/TrustBadges";
import { getCatalog } from "@/lib/store";
import { pageMetadata } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata(
  "Our Story",
  "Rooted in Tradition. Inspired by Faith. Built on Trust. Read the Deepamrit story — our belief, our vision and our promise for every home and every prayer.",
);

const PILLARS = [
  {
    icon: Flame,
    title: "Rooted in Tradition",
    text: "Inspired by India's rich cultural heritage, timeless traditions and spiritual values.",
  },
  {
    icon: Sparkles,
    title: "Inspired by Faith",
    text: "Quality pooja essentials that enrich moments of devotion, gratitude and togetherness.",
  },
  {
    icon: HeartHandshake,
    title: "Built on Trust",
    text: "Dependable and affordable essentials, with relationships of trust that last for generations.",
  },
];

export default async function StoryPage() {
  const { settings } = await getCatalog();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-cream pt-12 pb-10 md:pt-20 md:pb-14">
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
          <p className="eyebrow eyebrow-center mt-7 justify-center">Our Story</p>
          <h1 className="display-title mx-auto mt-4 max-w-4xl text-[1.9rem] text-espresso sm:text-[2.4rem] lg:text-[2.9rem]">
            Rooted in Tradition. <em className="text-gleam not-italic">Inspired by Faith.</em> Built on Trust.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-clay sm:text-base">
            Deepamrit was born from a simple yet meaningful belief — that the peace, purity and positivity of
            prayer should be a part of every home.
          </p>
        </div>
      </section>

      {/* Opening: image + first paragraphs */}
      <section className="relative overflow-hidden bg-ivory py-14 md:py-20">
        <div className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 opacity-35">
          <div className="mandala absolute inset-0" />
        </div>
        <div className="container-x relative grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal className="relative mx-auto w-full max-w-[320px] sm:max-w-[400px]">
            <div className="pointer-events-none absolute top-1/2 left-1/2 h-[108%] w-[108%] -translate-x-1/2 -translate-y-1/2">
              <div className="mandala absolute inset-0" />
            </div>
            <Image
              src="/images/hero-collection.webp"
              alt="Deepamrit sacred pooja collection — pooja ghee, til oil, camphor, agarbatti, dhoop and ghee wicks"
              width={1335}
              height={1178}
              sizes="(max-width: 640px) 80vw, 400px"
              className="relative z-10 h-auto w-full drop-shadow-[0_22px_28px_rgba(43,23,14,0.2)]"
            />
          </Reveal>

          <Reveal delay={0.08}>
            <p className="eyebrow">The beginning</p>
            <h2 className="display-title mt-3 text-[1.65rem] text-espresso sm:text-[2rem]">
              A simple belief, <em className="text-gleam not-italic">a meaningful journey.</em>
            </h2>
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-clay">
              <p>
                Inspired by India&rsquo;s rich cultural heritage, timeless traditions and spiritual values, we
                are committed to bringing quality pooja essentials into everyday life.
              </p>
              <p>
                From the sacred glow of a diya to the soothing fragrance of agarbatti, camphor and dhoop, our
                products are thoughtfully developed to enrich moments of devotion, gratitude and togetherness.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Quote band */}
      <section className="bg-cream py-14 md:py-20">
        <div className="container-x">
          <Reveal className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] bg-espresso p-8 text-center text-cream shadow-soft sm:p-12">
            <div className="pointer-events-none absolute -top-20 -left-20 h-64 w-64 opacity-40">
              <div className="mandala absolute inset-0" />
            </div>
            <div className="pointer-events-none absolute -right-20 -bottom-20 h-64 w-64 opacity-40">
              <div className="mandala absolute inset-0" />
            </div>
            <div className="relative">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-cream/[0.06]">
                <Sparkles className="h-5 w-5 text-flame" aria-hidden />
              </div>
              <p className="mx-auto mt-7 max-w-2xl font-display text-[1.3rem] leading-[1.4] font-medium text-cream italic sm:text-[1.65rem]">
                &ldquo;At Deepamrit, we believe that devotion deserves quality, consistency and care.&rdquo;
              </p>
              <p className="mx-auto mt-5 max-w-2xl text-[14.5px] leading-relaxed text-cream/75">
                Our purpose is to make dependable and affordable pooja essentials accessible to every household,
                while preserving the essence of our traditions.
              </p>
              <div className="mt-7 flex items-center justify-center gap-3">
                <span className="h-px w-10 bg-gold/60" />
                <span className="text-[10.5px] font-semibold tracking-[0.2em] text-gold uppercase">
                  The Deepamrit promise
                </span>
                <span className="h-px w-10 bg-gold/60" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Three pillars */}
      <section className="bg-ivory py-14 md:py-20">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow eyebrow-center justify-center">What we stand for</p>
            <h2 className="display-title mt-3 text-[1.65rem] text-espresso sm:text-[2rem]">
              Three words, <em className="text-gleam not-italic">one promise.</em>
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {PILLARS.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 0.06}>
                <div className="h-full rounded-2xl border border-espresso/8 bg-cream/70 p-6 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-card">
                  <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-saffron/10 text-saffron">
                    <pillar.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 font-display text-[1.15rem] leading-tight text-espresso">{pillar.title}</h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-clay">{pillar.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The dream */}
      <section className="relative overflow-hidden bg-cream py-16 md:py-24">
        <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-saffron/8 blur-3xl" />
        <div className="container-x relative">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow eyebrow-center justify-center">Our dream</p>
            <h2 className="display-title mt-3 text-[1.65rem] text-espresso sm:text-[2rem] lg:text-[2.3rem]">
              Every Indian household, <em className="text-gleam not-italic">every prayer.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.06} className="mx-auto mt-8 max-w-3xl space-y-5 text-center text-[15px] leading-relaxed text-clay sm:text-base">
            <p>
              We are growing with one clear dream — to reach every Indian household and become the most trusted
              and preferred choice for everyday pooja essentials.
            </p>
            <p>
              Our vision goes beyond offering products. We aspire to become an integral part of every
              family&rsquo;s daily worship, spiritual journey and sacred celebrations, building relationships of
              trust that last for generations.
            </p>
            <p>
              With faith as our foundation, quality as our commitment and customer trust as our strength, we are
              on a journey to bring Deepamrit into every home and every prayer.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mx-auto mt-12 max-w-3xl">
            <div className="relative overflow-hidden rounded-[2rem] border border-gold/30 bg-sand px-6 py-10 text-center sm:px-10">
              <p className="font-display text-[1.5rem] leading-tight text-espresso sm:text-[2rem]">
                Every Home. Every Prayer. <span className="text-gleam">Deepamrit.</span>
              </p>
              <p className="mt-3 text-[15px] font-medium text-maroon sm:text-[1.05rem]">
                हर घर में आस्था, हर पूजा में दीपामृत।
              </p>
            </div>
          </Reveal>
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
                Bring Deepamrit <em className="text-gleam not-italic">into your home.</em>
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-clay">
                Explore our pooja essentials, or write to us at{" "}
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
