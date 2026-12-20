"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, Loader2, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { whatsappLink } from "@/lib/format";
import type { Settings } from "@/lib/types";

const SUBJECTS = [
  "Order help",
  "Product question",
  "Bulk or festive enquiry",
  "Gifting",
  "Feedback",
  "Something else",
];

export default function ContactView({ settings }: { settings: Settings }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (name.trim().length < 2) return setError("Please enter your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError("Please enter a valid email address.");
    if (phone.trim() && !/^[6-9]\d{9}$/.test(phone.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, ""))) {
      return setError("Please enter a valid 10-digit mobile number, or leave it blank.");
    }
    if (message.trim().length < 5) return setError("Please write a short message.");

    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, subject, message }),
      });
      const data = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) throw new Error(data.error || "Could not send your message. Please try again.");
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send your message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setSubject(SUBJECTS[0]);
    setMessage("");
    setError("");
    setSent(false);
  };

  return (
    <>
      <section className="relative overflow-hidden bg-cream py-12 md:py-20">
        <div className="pointer-events-none absolute -top-24 -right-24 h-[26rem] w-[26rem] opacity-35">
          <div className="mandala absolute inset-0" />
        </div>
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-saffron/10 blur-3xl" />

        <div className="container-x relative">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[11px] font-medium tracking-[0.08em] text-clay uppercase"
          >
            <Link href="/" className="transition-colors hover:text-saffron">
              Home
            </Link>
            <span className="text-clay/40">/</span>
            <span className="text-espresso">Contact</span>
          </nav>

          <div className="mt-8 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            {/* Info */}
            <div>
              <p className="eyebrow">Contact</p>
              <h1 className="display-title mt-3 text-[1.9rem] text-espresso sm:text-[2.3rem]">
                We would love to <em className="text-saffron">hear from you.</em>
              </h1>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-clay">
                Questions about a product, an order, or a festive requirement? Send us a message and our team will get
                back to you within one working day.
              </p>

              <div className="mt-8 space-y-3">
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="group flex items-start gap-4 rounded-2xl border border-espresso/8 bg-ivory/70 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:bg-ivory"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-saffron/10 text-saffron">
                    <Mail className="h-[18px] w-[18px]" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-[10px] font-bold tracking-[0.18em] text-clay uppercase">Email us</span>
                    <span className="mt-1 block text-[15px] font-semibold text-espresso break-all">
                      {settings.contactEmail}
                    </span>
                  </span>
                </a>

                {settings.contactPhone && (
                  <a
                    href={`tel:${settings.contactPhone.replace(/\s+/g, "")}`}
                    className="group flex items-start gap-4 rounded-2xl border border-espresso/8 bg-ivory/70 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:bg-ivory"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-saffron/10 text-saffron">
                      <Phone className="h-[18px] w-[18px]" aria-hidden />
                    </span>
                    <span>
                      <span className="block text-[10px] font-bold tracking-[0.18em] text-clay uppercase">Call us</span>
                      <span className="mt-1 block text-[15px] font-semibold text-espresso">{settings.contactPhone}</span>
                    </span>
                  </a>
                )}

                {settings.whatsapp && (
                  <a
                    href={whatsappLink(settings.whatsapp, "Namaste Deepamrit! I have a question.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-4 rounded-2xl border border-espresso/8 bg-ivory/70 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:bg-ivory"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-saffron/10 text-saffron">
                      <MessageCircle className="h-[18px] w-[18px]" aria-hidden />
                    </span>
                    <span>
                      <span className="block text-[10px] font-bold tracking-[0.18em] text-clay uppercase">WhatsApp</span>
                      <span className="mt-1 block text-[15px] font-semibold text-espresso">Chat with our team</span>
                    </span>
                  </a>
                )}

                <div className="flex items-start gap-4 rounded-2xl border border-espresso/8 bg-ivory/70 p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-saffron/10 text-saffron">
                    <MapPin className="h-[18px] w-[18px]" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-[10px] font-bold tracking-[0.18em] text-clay uppercase">Our address</span>
                    <span className="mt-1 block text-[14px] leading-relaxed font-medium text-espresso">
                      {settings.address}
                    </span>
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-2xl bg-sand/70 p-4 text-[13px] leading-relaxed text-clay">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-saffron" aria-hidden />
                <p>
                  <strong className="font-semibold text-espresso">Need order help?</strong> Please include your order ID
                  (for example, DP-XXXXXX) so we can assist you faster.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="relative">
              <div className="pointer-events-none absolute -inset-3 rounded-[2.25rem] border border-gold/25" aria-hidden />
              <div className="relative overflow-hidden rounded-[2rem] border border-espresso/8 bg-ivory p-6 shadow-soft sm:p-8">
                {sent ? (
                  <div className="flex min-h-[440px] flex-col items-center justify-center text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-leaf/10 text-leaf">
                      <CheckCircle2 className="h-9 w-9" strokeWidth={1.6} aria-hidden />
                    </div>
                    <h2 className="mt-5 font-display text-[1.5rem] leading-tight font-semibold text-espresso">
                      Your message is with us.
                    </h2>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-clay">
                      Thank you for writing in. Our team will reply to <strong className="text-espresso">{email}</strong>{" "}
                      within one working day.
                    </p>
                    <button type="button" onClick={resetForm} className="btn btn-outline btn-sm mt-7">
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} noValidate>
                    <h2 className="font-display text-[1.9rem] leading-none font-semibold text-espresso">Send a message</h2>
                    <p className="mt-2 text-[13px] text-clay">Fields marked with * are required.</p>

                    {error && (
                      <div
                        role="alert"
                        className="mt-5 rounded-2xl border border-maroon/20 bg-maroon/[0.06] px-4 py-3 text-[13px] font-medium text-maroon"
                      >
                        {error}
                      </div>
                    )}

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="field-label">
                          Your name *
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={name}
                          onChange={(event) => setName(event.target.value)}
                          placeholder="Aarav Sharma"
                          className="field"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="field-label">
                          Email address *
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(event) => setEmail(event.target.value)}
                          placeholder="you@example.com"
                          className="field"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-phone" className="field-label">
                          Mobile number <span className="normal-case opacity-70">(optional)</span>
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          inputMode="numeric"
                          autoComplete="tel"
                          value={phone}
                          onChange={(event) => setPhone(event.target.value)}
                          placeholder="98765 43210"
                          className="field"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-subject" className="field-label">
                          Subject
                        </label>
                        <select
                          id="contact-subject"
                          name="subject"
                          value={subject}
                          onChange={(event) => setSubject(event.target.value)}
                          className="field"
                        >
                          {SUBJECTS.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="contact-message" className="field-label">
                          Your message *
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={5}
                          value={message}
                          onChange={(event) => setMessage(event.target.value)}
                          placeholder="Tell us how we can help…"
                          className="field resize-y"
                          required
                        />
                      </div>
                    </div>

                    <button type="submit" disabled={sending} className="btn btn-primary mt-6 w-full">
                      {sending ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                          Sending…
                        </>
                      ) : (
                        <>
                          Send message
                          <Send className="h-4 w-4" aria-hidden />
                        </>
                      )}
                    </button>
                    <p className="mt-3 text-center text-[11.5px] text-clay/80">
                      We use your details only to reply to this message.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
