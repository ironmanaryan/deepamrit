"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Megaphone, Phone, RotateCcw, Save, Sparkles, Truck } from "lucide-react";
import { Card, PanelHeader, Spinner } from "./ui";
import { formatINR } from "@/lib/format";
import type { Settings } from "@/lib/types";

type ToastFn = (message: string, kind?: "success" | "error") => void;

type SettingsPanelProps = {
  settings: Settings;
  onRefresh: () => Promise<void>;
  toast: ToastFn;
};

type FormState = {
  announcements: string;
  heroEyebrow: string;
  heroTitle: string;
  heroHighlight: string;
  heroText: string;
  heroNote: string;
  shippingFee: string;
  freeShippingAbove: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  whatsapp: string;
  instagram: string;
  footerNote: string;
};

function toForm(settings: Settings): FormState {
  return {
    announcements: settings.announcements.join("\n"),
    heroEyebrow: settings.heroEyebrow,
    heroTitle: settings.heroTitle,
    heroHighlight: settings.heroHighlight,
    heroText: settings.heroText,
    heroNote: settings.heroNote,
    shippingFee: String(settings.shippingFee),
    freeShippingAbove: String(settings.freeShippingAbove),
    contactEmail: settings.contactEmail,
    contactPhone: settings.contactPhone,
    address: settings.address,
    whatsapp: settings.whatsapp,
    instagram: settings.instagram,
    footerNote: settings.footerNote,
  };
}

export default function SettingsPanel({ settings, onRefresh, toast }: SettingsPanelProps) {
  const [form, setForm] = useState<FormState>(() => toForm(settings));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(toForm(settings));
  }, [settings]);

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (error) setError("");
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (!form.heroTitle.trim() || !form.heroHighlight.trim()) {
      setError("Hero title and highlighted text are both required.");
      return;
    }
    const shippingFee = Number(form.shippingFee);
    const freeShippingAbove = Number(form.freeShippingAbove);
    if (!Number.isFinite(shippingFee) || shippingFee < 0) {
      setError("Shipping fee must be zero or more.");
      return;
    }
    if (!Number.isFinite(freeShippingAbove) || freeShippingAbove < 0) {
      setError("Free shipping threshold must be zero or more.");
      return;
    }

    setSaving(true);
    try {
      const payload: Settings = {
        announcements: form.announcements
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean)
          .slice(0, 6),
        heroEyebrow: form.heroEyebrow.trim(),
        heroTitle: form.heroTitle.trim(),
        heroHighlight: form.heroHighlight.trim(),
        heroText: form.heroText.trim(),
        heroNote: form.heroNote.trim(),
        shippingFee,
        freeShippingAbove,
        contactEmail: form.contactEmail.trim(),
        contactPhone: form.contactPhone.trim(),
        address: form.address.trim(),
        whatsapp: form.whatsapp.trim(),
        instagram: form.instagram.trim(),
        footerNote: form.footerNote.trim(),
      };
      const response = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) throw new Error(data.error || "Could not save the settings.");
      await onRefresh();
      toast("Storefront settings saved. Your site is updated.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save the settings.");
    } finally {
      setSaving(false);
    }
  };

  const freeAbove = Number(form.freeShippingAbove) || 0;
  const fee = Number(form.shippingFee) || 0;

  return (
    <div>
      <PanelHeader
        eyebrow="Storefront"
        title="Look & feel"
        text="Edit the words, shipping rules and contact details customers see on your storefront. Changes go live right away."
      />

      <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-5">
          {error && (
            <div
              role="alert"
              className="rounded-2xl border border-maroon/20 bg-maroon/[0.06] px-4 py-3.5 text-[13px] font-medium text-maroon"
            >
              {error}
            </div>
          )}

          {/* Announcements */}
          <Card className="p-5 sm:p-6">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-saffron/12 text-saffron">
                <Megaphone className="h-[18px] w-[18px]" aria-hidden />
              </span>
              <div>
                <h3 className="font-display text-[1.6rem] leading-none font-semibold text-espresso">
                  Announcement bar
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-clay">
                  Short messages that scroll across the very top of your storefront.
                </p>
              </div>
            </div>
            <div className="mt-5">
              <label htmlFor="sf-announcements" className="field-label">
                Messages <span className="normal-case opacity-70">(one per line, up to 6)</span>
              </label>
              <textarea
                id="sf-announcements"
                rows={3}
                value={form.announcements}
                onChange={(event) => setField("announcements", event.target.value)}
                placeholder={"Free shipping on orders above ₹499\nPure puja essentials, made with devotion"}
                className="field resize-y"
              />
              <p className="mt-1.5 text-[11px] text-clay">
                Leave a line empty to remove it. If all lines are empty, the last saved messages are kept.
              </p>
            </div>
          </Card>

          {/* Hero */}
          <Card className="p-5 sm:p-6">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-saffron/12 text-saffron">
                <Sparkles className="h-[18px] w-[18px]" aria-hidden />
              </span>
              <div>
                <h3 className="font-display text-[1.6rem] leading-none font-semibold text-espresso">Home page hero</h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-clay">
                  The first words a visitor reads. Keep the title short and warm.
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="sf-hero-eyebrow" className="field-label">
                  Small label above the title
                </label>
                <input
                  id="sf-hero-eyebrow"
                  type="text"
                  value={form.heroEyebrow}
                  onChange={(event) => setField("heroEyebrow", event.target.value)}
                  placeholder="Made with devotion"
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="sf-hero-note" className="field-label">
                  Small note <span className="normal-case opacity-70">(reserved for future use)</span>
                </label>
                <input
                  id="sf-hero-note"
                  type="text"
                  value={form.heroNote}
                  onChange={(event) => setField("heroNote", event.target.value)}
                  placeholder="Pure • Authentic • Fast delivery"
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="sf-hero-title" className="field-label">
                  Title — first part *
                </label>
                <input
                  id="sf-hero-title"
                  type="text"
                  value={form.heroTitle}
                  onChange={(event) => setField("heroTitle", event.target.value)}
                  placeholder="Every flame begins with"
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="sf-hero-highlight" className="field-label">
                  Title — highlighted part *
                </label>
                <input
                  id="sf-hero-highlight"
                  type="text"
                  value={form.heroHighlight}
                  onChange={(event) => setField("heroHighlight", event.target.value)}
                  placeholder="something pure."
                  className="field"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="sf-hero-text" className="field-label">
                  Supporting paragraph
                </label>
                <textarea
                  id="sf-hero-text"
                  rows={3}
                  value={form.heroText}
                  onChange={(event) => setField("heroText", event.target.value)}
                  placeholder="Handpicked ghee, til oil, dhoop and camphor for your daily puja…"
                  className="field resize-y"
                />
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-gold/25 bg-cream/60 px-4 py-4">
              <p className="text-[9.5px] font-bold tracking-[0.18em] text-clay uppercase">Live preview</p>
              <p className="mt-2 text-[10px] font-bold tracking-[0.18em] text-saffron uppercase">
                {form.heroEyebrow || "Made with devotion"}
              </p>
              <p className="mt-1.5 font-display text-[1.9rem] leading-[1.02] font-semibold text-espresso">
                {form.heroTitle || "Every flame begins with"}{" "}
                <em className="text-saffron">{form.heroHighlight || "something pure."}</em>
              </p>
              {form.heroText && <p className="mt-2 line-clamp-2 text-[12px] leading-relaxed text-clay">{form.heroText}</p>}
            </div>
          </Card>

          {/* Contact */}
          <Card className="p-5 sm:p-6">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-saffron/12 text-saffron">
                <Phone className="h-[18px] w-[18px]" aria-hidden />
              </span>
              <div>
                <h3 className="font-display text-[1.6rem] leading-none font-semibold text-espresso">
                  Contact &amp; footer
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-clay">
                  Shown on the contact page, footer and order confirmation. Leave optional fields blank to hide them.
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="sf-email" className="field-label">
                  Contact email
                </label>
                <input
                  id="sf-email"
                  type="email"
                  value={form.contactEmail}
                  onChange={(event) => setField("contactEmail", event.target.value)}
                  placeholder="care@deepamrit.in"
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="sf-phone" className="field-label">
                  Phone number <span className="normal-case opacity-70">(optional)</span>
                </label>
                <input
                  id="sf-phone"
                  type="tel"
                  value={form.contactPhone}
                  onChange={(event) => setField("contactPhone", event.target.value)}
                  placeholder="+91 98765 43210"
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="sf-whatsapp" className="field-label">
                  WhatsApp number <span className="normal-case opacity-70">(optional)</span>
                </label>
                <input
                  id="sf-whatsapp"
                  type="tel"
                  value={form.whatsapp}
                  onChange={(event) => setField("whatsapp", event.target.value)}
                  placeholder="9876543210"
                  className="field"
                />
                <p className="mt-1.5 text-[11px] text-clay">10-digit number. Adds a WhatsApp link to the footer.</p>
              </div>
              <div>
                <label htmlFor="sf-instagram" className="field-label">
                  Instagram link <span className="normal-case opacity-70">(optional)</span>
                </label>
                <input
                  id="sf-instagram"
                  type="url"
                  value={form.instagram}
                  onChange={(event) => setField("instagram", event.target.value)}
                  placeholder="https://instagram.com/…"
                  className="field"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="sf-address" className="field-label">
                  Address
                </label>
                <input
                  id="sf-address"
                  type="text"
                  value={form.address}
                  onChange={(event) => setField("address", event.target.value)}
                  placeholder="Deepamrit Products Private Limited, India"
                  className="field"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="sf-footer" className="field-label">
                  Footer description
                </label>
                <textarea
                  id="sf-footer"
                  rows={3}
                  value={form.footerNote}
                  onChange={(event) => setField("footerNote", event.target.value)}
                  placeholder="A short line about Deepamrit, shown in the footer."
                  className="field resize-y"
                />
              </div>
            </div>
          </Card>
        </div>

        {/* Side column */}
        <div className="space-y-5 xl:sticky xl:top-24 xl:self-start">
          <Card className="p-5 sm:p-6">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-saffron/12 text-saffron">
                <Truck className="h-[18px] w-[18px]" aria-hidden />
              </span>
              <div>
                <h3 className="font-display text-[1.6rem] leading-none font-semibold text-espresso">Shipping</h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-clay">
                  Applied to every new order at checkout.
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
              <div>
                <label htmlFor="sf-shipping-fee" className="field-label">
                  Shipping fee (₹)
                </label>
                <input
                  id="sf-shipping-fee"
                  type="number"
                  min={0}
                  step="1"
                  inputMode="numeric"
                  value={form.shippingFee}
                  onChange={(event) => setField("shippingFee", event.target.value)}
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="sf-free-above" className="field-label">
                  Free shipping above (₹)
                </label>
                <input
                  id="sf-free-above"
                  type="number"
                  min={0}
                  step="1"
                  inputMode="numeric"
                  value={form.freeShippingAbove}
                  onChange={(event) => setField("freeShippingAbove", event.target.value)}
                  className="field"
                />
                <p className="mt-1.5 text-[11px] text-clay">Set to 0 to charge shipping on every order.</p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-gold/25 bg-cream/60 px-4 py-3.5 text-[12.5px] leading-relaxed text-clay">
              {freeAbove > 0 ? (
                <>
                  Orders of <strong className="font-semibold text-espresso">{formatINR(freeAbove)}</strong> or more ship
                  free. Smaller orders pay <strong className="font-semibold text-espresso">{formatINR(fee)}</strong>.
                </>
              ) : (
                <>
                  Every order pays <strong className="font-semibold text-espresso">{formatINR(fee)}</strong> for
                  shipping.
                </>
              )}
            </div>
          </Card>

          <Card className="p-5 sm:p-6">
            <h3 className="font-display text-[1.5rem] leading-none font-semibold text-espresso">Publish changes</h3>
            <p className="mt-2 text-[12.5px] leading-relaxed text-clay">
              Save to update your live storefront. Product and order changes are saved separately.
            </p>
            <button type="submit" disabled={saving} className="btn btn-primary mt-5 w-full">
              {saving ? (
                <>
                  <Spinner /> Saving changes…
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" aria-hidden />
                  Save storefront settings
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setForm(toForm(settings));
                setError("");
              }}
              disabled={saving}
              className="btn btn-outline btn-sm mt-2.5 w-full"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden />
              Discard unsaved changes
            </button>
            <p className="mt-4 border-t border-espresso/8 pt-4 text-[11px] leading-relaxed text-clay/80">
              To change the admin password, update the <code className="rounded bg-sand px-1 py-0.5 text-[10px]">ADMIN_PASSWORD</code>{" "}
              environment variable in your Vercel project and redeploy.
            </p>
          </Card>
        </div>
      </form>
    </div>
  );
}
