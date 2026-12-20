"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Flame, Lock, Package, ShoppingBag, Sparkles } from "lucide-react";
import { Spinner } from "./ui";

const PERKS = [
  { icon: Package, title: "Products & stock", text: "Add new essentials, update prices and manage availability." },
  { icon: ShoppingBag, title: "Orders & customers", text: "See every order and move it from new to delivered." },
  { icon: Sparkles, title: "Storefront content", text: "Update the hero, announcements and contact details in seconds." },
];

export default function LoginScreen({ onSuccess }: { onSuccess: () => Promise<void> | void }) {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!password) {
      setError("Please enter your password.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        throw new Error(data.error || "Could not sign you in. Please try again.");
      }
      await onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not sign you in. Please try again.");
      setBusy(false);
    }
  };

  return (
    <div className="grid min-h-screen bg-cream lg:grid-cols-[1.05fr_0.95fr]">
      {/* Brand panel */}
      <aside
        className="relative hidden overflow-hidden p-12 text-cream lg:flex lg:flex-col lg:justify-between xl:p-16"
        style={{
          backgroundImage:
            "radial-gradient(70% 80% at 85% 10%, rgba(217,106,31,0.34), transparent 62%), radial-gradient(55% 70% at 0% 100%, rgba(196,154,82,0.2), transparent 65%), #2b170e",
        }}
      >
        <div className="pointer-events-none absolute top-1/2 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 opacity-30">
          <div className="mandala absolute inset-0" />
        </div>

        <div className="relative flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cream shadow-card">
            <Image src="/images/logo-mark.png" alt="" width={128} height={128} className="h-9 w-9" />
          </span>
          <div>
            <p className="font-display text-2xl leading-none font-semibold text-cream">Deepamrit</p>
            <p className="mt-1 text-[9.5px] font-semibold tracking-[0.24em] text-gold uppercase">Admin Studio</p>
          </div>
        </div>

        <div className="relative max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-cream/[0.06] px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-gold uppercase">
            <Flame className="h-3.5 w-3.5 text-flame" aria-hidden />
            Store owner access
          </span>
          <h1 className="display-title mt-6 text-[3.6rem] leading-[0.98] text-cream xl:text-[4.4rem]">
            The Deepamrit <em className="text-flame">Studio.</em>
          </h1>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-cream/65">
            One calm place to look after your storefront — products, orders, messages and everything in between.
          </p>

          <ul className="mt-10 space-y-4">
            {PERKS.map((perk) => (
              <li key={perk.title} className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-cream/[0.05] text-flame">
                  <perk.icon className="h-[18px] w-[18px]" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-cream">{perk.title}</span>
                  <span className="mt-0.5 block text-[13px] leading-relaxed text-cream/55">{perk.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-[11px] tracking-[0.14em] text-cream/40 uppercase">
          Deepamrit Products Private Limited • Made with devotion
        </p>
      </aside>

      {/* Form panel */}
      <main className="relative flex flex-col justify-center px-5 py-12 sm:px-10 lg:px-14">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-saffron/10 blur-3xl lg:hidden" />
        <div className="relative mx-auto w-full max-w-[420px]">
          <div className="flex items-center justify-between lg:hidden">
            <Image src="/images/logo.png" alt="Deepamrit" width={307} height={143} className="h-11 w-auto" />
            <span className="rounded-full border border-gold/30 bg-ivory px-3 py-1.5 text-[9.5px] font-bold tracking-[0.18em] text-saffron uppercase">
              Admin Studio
            </span>
          </div>

          <div className="mt-10 lg:mt-0">
            <p className="text-[10px] font-bold tracking-[0.22em] text-saffron uppercase">Welcome back</p>
            <h2 className="display-title mt-3 text-[2.8rem] leading-none text-espresso">Sign in to your studio.</h2>
            <p className="mt-4 text-sm leading-relaxed text-clay">
              Enter your admin password to manage products, orders and the storefront.
            </p>
          </div>

          <form onSubmit={onSubmit} noValidate className="mt-8">
            <label htmlFor="admin-password" className="field-label">
              Admin password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-clay" aria-hidden />
              <input
                id="admin-password"
                name="password"
                type={show ? "text" : "password"}
                autoComplete="current-password"
                autoFocus
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  if (error) setError("");
                }}
                placeholder="Enter your password"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "admin-password-error" : undefined}
                className="field !py-3.5 !pr-12 !pl-11"
              />
              <button
                type="button"
                onClick={() => setShow((prev) => !prev)}
                aria-label={show ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-3 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-clay transition-colors hover:bg-sand hover:text-espresso"
              >
                {show ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />}
              </button>
            </div>

            {error && (
              <div
                id="admin-password-error"
                role="alert"
                className="mt-4 rounded-2xl border border-maroon/20 bg-maroon/[0.06] px-4 py-3 text-[13px] font-medium text-maroon"
              >
                {error}
              </div>
            )}

            <button type="submit" disabled={busy} className="btn btn-primary mt-6 w-full">
              {busy ? (
                <>
                  <Spinner /> Opening your studio…
                </>
              ) : (
                <>
                  Enter the studio
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-espresso/8 bg-ivory/70 px-4 py-3.5 text-[12px] leading-relaxed text-clay">
            <Lock className="h-4 w-4 shrink-0 text-leaf" aria-hidden />
            This area is private. Only the store owner with the admin password can sign in.
          </div>

          <Link
            href="/"
            className="mt-7 inline-flex items-center gap-1.5 text-[11.5px] font-semibold tracking-[0.1em] text-clay uppercase transition-colors hover:text-saffron"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            Back to the store
          </Link>
        </div>
      </main>
    </div>
  );
}
