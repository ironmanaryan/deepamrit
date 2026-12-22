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
    <section className="relative bg-cream pt-10 pb-3 md:pt-12 md:pb-5">
      <div className="container-x">
        <Reveal>
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="display-title text-center text-[1.5rem] leading-tight text-maroon sm:text-[2rem]">
              Write purity in every rituals
            </h2>
            <p className="mx-auto mt-2 text-[12.5px] leading-relaxed text-clay sm:text-[13.5px]">
              A trusted Indian brand for authentic pooja essentials.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-4">
              {REGISTRATIONS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-2.5 rounded-xl border border-gold/50 bg-ivory px-3 py-3 text-left shadow-[0_12px_26px_-24px_rgba(43,23,14,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:border-gold sm:gap-3 sm:px-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-cream text-maroon sm:h-11 sm:w-11">
                    <item.icon className="h-[18px] w-[18px]" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[0.9rem] leading-tight font-semibold text-espresso sm:text-[0.98rem]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[10px] leading-snug text-clay sm:text-[10.5px]">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
