import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Our Articles",
  "Pooja tips, ritual guides, product knowledge and devotional insights from Deepamrit — a simple guide to daily puja essentials.",
);

const ARTICLES = [
  {
    slug: "daily-pooja-essentials-checklist",
    title: "Daily Pooja Essentials Checklist",
    image: "/images/ritual/ritual-1.webp",
    alt: "Golden diya with a glowing flame",
    intro: "A calm daily puja does not need many things. It needs the right few.",
    body: [
      "Start with a clean diya and a Cow Ghee Wick, then add a little Pure Pooja Ghee or Pooja Til Oil. A steady flame is the heart of the ritual.",
      "Keep one premium agarbatti, a small bowl of Bhimseni Camphor and a matchbox within reach. Water, flowers and a simple thali complete the setup.",
      "Store everything in a dry place. Close the camphor jar and agarbatti pouch after use so the fragrance and purity stay intact.",
    ],
  },
  {
    slug: "agarbatti-vs-dhoop-sticks",
    title: "Agarbatti vs Dhoop Sticks: What to Choose?",
    image: "/images/ritual/ritual-2.webp",
    alt: "Incense holder with lit agarbatti sticks",
    intro: "Both carry fragrance. They differ in how they burn and where they fit best.",
    body: [
      "Agarbatti is a bamboo stick coated with fragrance. It is easy to hold, easy to place in a holder and ideal for daily puja and aarti.",
      "Dhoop sticks are bamboo-free. They burn shorter and release a fuller, more direct fragrance — good for havan, meditation and a quick room refresh.",
      "For a daily mandir, keep one soft agarbatti like Rose or Mogra. For festival days and longer sitting, a Loban or Chandan fragrance works well.",
    ],
  },
  {
    slug: "benefits-of-pooja-ghee-in-rituals",
    title: "Benefits of Pooja Ghee in Rituals",
    image: "/images/products/pure-pooja-ghee-1l.webp",
    alt: "Deepamrit Pure Pooja Ghee jar",
    intro: "Ghee is the traditional fuel for a diya and havan for a reason.",
    body: [
      "Pure ghee burns clean and steady. The flame stays even, so the diya does not smoke or go out quickly.",
      "It also carries a warm, familiar aroma that makes the puja space feel calm and complete.",
      "Deepamrit Pooja Ghee is non-edible and made only for puja use. Keep it sealed and store it away from sunlight.",
    ],
  },
  {
    slug: "significance-of-camphor-in-worship",
    title: "Significance of Camphor in Worship",
    image: "/images/products/bhimseni-camphor-jar.webp",
    alt: "Deepamrit Bhimseni Camphor jar",
    intro: "Camphor marks the closing of aarti and fills the room with a fresh, pure air.",
    body: [
      "When camphor burns in the aarti plate, it leaves no residue. That is why it is seen as a symbol of complete surrender.",
      "Bhimseni camphor is known for a clean, strong aroma and a full burn. A small piece is enough for the daily aarti.",
      "Always place camphor in a metal plate and keep it away from children. Store the jar closed, in a cool and dry place.",
    ],
  },
];

export default function ArticlesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-cream pt-10 pb-8 md:pt-14">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-saffron/10 blur-3xl" />
        <div className="container-x relative text-center">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-2 text-[11px] font-medium tracking-[0.08em] text-clay uppercase"
          >
            <Link href="/" className="transition-colors hover:text-saffron">
              Home
            </Link>
            <span className="text-clay/40">/</span>
            <span className="text-espresso">Our Articles</span>
          </nav>
          <p className="eyebrow eyebrow-center mt-6 justify-center">Our articles</p>
          <h1 className="display-title mx-auto mt-3 max-w-2xl text-[1.8rem] text-espresso sm:text-[2.3rem]">
            Pooja tips, <em className="text-gleam not-italic">made simple.</em>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[14px] leading-relaxed text-clay">
            Short guides on daily puja, fragrances and product care — written by the Deepamrit team.
          </p>
        </div>
      </section>

      <section className="bg-cream pb-16 md:pb-24">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          {ARTICLES.map((article, index) => (
            <Reveal key={article.slug} delay={index * 0.05}>
              <article
                id={article.slug}
                className="flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-gold/25 bg-ivory shadow-card sm:flex-row"
              >
                <div className="relative h-44 w-full shrink-0 bg-sand sm:h-auto sm:w-[38%]">
                  <Image
                    src={article.image}
                    alt={article.alt}
                    fill
                    sizes="(max-width: 640px) 92vw, 260px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h2 className="display-title text-[1.25rem] leading-tight text-espresso">{article.title}</h2>
                  <p className="mt-2 text-[13px] font-medium italic text-cocoa">{article.intro}</p>
                  <div className="mt-3 space-y-2.5 text-[12.5px] leading-relaxed text-clay">
                    {article.body.map((para) => (
                      <p key={para.slice(0, 24)}>{para}</p>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="container-x mt-10">
          <Reveal className="flex flex-col items-center justify-between gap-4 rounded-[1.5rem] border border-gold/25 bg-sand px-6 py-7 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="display-title text-[1.35rem] text-espresso sm:text-[1.55rem]">
                Keep your puja thali <em className="text-gleam not-italic">complete.</em>
              </h2>
              <p className="mt-1.5 text-[13px] text-clay">Shop pure ghee, til oil, camphor, agarbatti and ghee wicks.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/shop" className="btn btn-primary shine">
                Shop all products
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/about" className="btn btn-outline">
                Our story
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
