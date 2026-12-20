import { Award, BadgeCheck, Landmark, ShieldCheck } from "lucide-react";
import Reveal from "./Reveal";

const REGISTRATIONS = [
  {
    icon: Award,
    title: "DPIIT Recognised Startup",
    text: "Recognised under the Startup India initiative",
  },
  {
    icon: BadgeCheck,
    title: "MSME Registered",
    text: "Udyam Registered Enterprise",
  },
  {
    icon: Landmark,
    title: "Private Limited Company",
    text: "Incorporated on 28 July 2026 under the Companies Act, 2013",
  },
  {
    icon: ShieldCheck,
    title: "GST Registered Business",
    text: "Registered since 3 August 2026",
  },
];

export default function TrustBadges() {
  return (
    <section className="relative bg-ivory py-10 md:py-14">
      <div className="container-x">
        <Reveal>
          <div className="mx-auto max-w-4xl rounded-[1.4rem] border border-gold/25 bg-cream/70 px-5 py-6 sm:px-8 sm:py-7">
            <div className="text-center">
              <p className="eyebrow eyebrow-center justify-center">Built on trust</p>
              <h2 className="display-title mt-2 text-[1.25rem] text-espresso sm:text-[1.55rem]">
                Rooted in tradition. <em className="text-gleam not-italic">Built on trust.</em>
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-[12px] leading-relaxed text-clay">
                At Deepamrit, we are committed to quality, authenticity, transparency and responsible business
                practices.
              </p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
              {REGISTRATIONS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-espresso/8 bg-ivory/85 px-3.5 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-saffron/10 text-saffron">
                    <item.icon className="h-3.5 w-3.5" aria-hidden />
                  </span>
                  <h3 className="mt-2 font-display text-[0.88rem] leading-tight text-espresso">{item.title}</h3>
                  <p className="mt-1 text-[10.5px] leading-snug text-clay">{item.text}</p>
                </div>
              ))}
            </div>

            <p className="mt-5 border-t border-espresso/10 pt-3 text-center text-[10.5px] leading-relaxed text-clay/85">
              Deepamrit Products Private Limited · CIN: U10500MH2026PTC474063 · GSTIN: 27AAMCD9370P1ZP · Incorporated
              28 July 2026 · Registered Office: R C Barrack No. 37/434, Chembur Colony, Mumbai, Maharashtra – 400074 ·{" "}
              <a href="mailto:info@deepamrit.com" className="font-semibold text-espresso hover:text-saffron">
                info@deepamrit.com
              </a>{" "}
              · Customer Support: +91 81695 14286
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
