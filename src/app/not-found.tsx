import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-cream px-5 py-16 text-center">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-saffron/10 blur-3xl" />
      <div className="relative">
        <Link href="/" aria-label="Deepamrit home" className="inline-block">
          <Image src="/images/logo.png" alt="Deepamrit" width={307} height={132} className="h-10 w-auto" />
        </Link>
        <p className="eyebrow eyebrow-center mt-10 justify-center">
          <Flame className="h-3.5 w-3.5" aria-hidden />
          404 — Page not found
        </p>
        <h1 className="display-title mt-4 text-[2rem] leading-[1.02] text-espresso sm:text-[3rem]">
          This page could not be <em className="text-gleam not-italic">found.</em>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-clay">
          The page you are looking for does not exist or may have moved. Let us take you back to the shop.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary">
            Back to home
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link href="/shop" className="btn btn-outline">
            Explore the collection
          </Link>
        </div>
      </div>
    </div>
  );
}
