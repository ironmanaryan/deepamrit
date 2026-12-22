"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Package,
  RefreshCw,
  Settings2,
  ShoppingBag,
  X,
} from "lucide-react";
import LoginScreen from "./LoginScreen";
import OverviewPanel from "./OverviewPanel";
import ProductsPanel from "./ProductsPanel";
import OrdersPanel from "./OrdersPanel";
import MessagesPanel from "./MessagesPanel";
import SettingsPanel from "./SettingsPanel";
import { Spinner } from "./ui";
import type { AdminData } from "@/lib/types";
import { formatINR } from "@/lib/format";

type Tab = "overview" | "products" | "orders" | "messages" | "settings";
type AuthState = "loading" | "guest" | "authed";
type ToastState = { id: number; message: string; kind: "success" | "error" };

const NAV: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "products", label: "Products", icon: Package },
  { id: "orders", label: "Orders", icon: ShoppingBag },
  { id: "messages", label: "Messages", icon: MessageSquare },
  { id: "settings", label: "Storefront", icon: Settings2 },
];

const TAB_META: Record<Tab, { label: string; crumb: string }> = {
  overview: { label: "Overview", crumb: "Your store at a glance" },
  products: { label: "Products", crumb: "Manage your collection" },
  orders: { label: "Orders", crumb: "Track and update orders" },
  messages: { label: "Messages", crumb: "Enquiries from the contact page" },
  settings: { label: "Storefront", crumb: "Hero, announcements and contact details" },
};

export default function AdminApp() {
  const [auth, setAuth] = useState<AuthState>("loading");
  const [data, setData] = useState<AdminData | null>(null);
  const [tab, setTab] = useState<Tab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dataError, setDataError] = useState("");
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const seenOrdersRef = useRef<Set<string> | null>(null);
  const baseTitleRef = useRef<string>("");

  const showToast = useCallback((message: string, kind: "success" | "error" = "success") => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message, kind });
    toastTimer.current = setTimeout(() => setToast(null), 3400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const loadData = useCallback(async (opts?: { silent?: boolean }): Promise<boolean> => {
    if (!opts?.silent) setDataError("");
    try {
      const response = await fetch("/api/admin/data", { cache: "no-store" });
      if (response.status === 401) {
        setAuth("guest");
        setData(null);
        return false;
      }
      const json = (await response.json().catch(() => ({}))) as Partial<AdminData> & { error?: string };
      if (!response.ok || !json.catalog || !json.orders || !json.messages) {
        throw new Error(json.error || "Could not load your store data.");
      }
      const seen = seenOrdersRef.current;
      if (seen) {
        const fresh = json.orders.filter((order) => !seen.has(order.id));
        if (fresh.length > 0) {
          const first = fresh[0];
          showToast(
            fresh.length === 1
              ? `New order ${first.id} from ${first.customer.name} • ${formatINR(first.total)}`
              : `${fresh.length} new orders received. Latest: ${first.id} • ${formatINR(first.total)}`,
          );
        }
      }
      seenOrdersRef.current = new Set(json.orders.map((order) => order.id));
      setData({ catalog: json.catalog, orders: json.orders, messages: json.messages });
      setAuth("authed");
      return true;
    } catch (error) {
      if (!opts?.silent) {
        setDataError(error instanceof Error ? error.message : "Could not load your store data.");
        setAuth((prev) => (prev === "loading" ? "guest" : prev));
      }
      return false;
    }
  }, [showToast]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  useEffect(() => {
    baseTitleRef.current = document.title;
  }, []);

  useEffect(() => {
    if (auth !== "authed") return;
    const count = data?.orders.filter((order) => order.status === "new").length ?? 0;
    document.title =
      count > 0 ? `(${count}) New order${count === 1 ? "" : "s"} • Deepamrit Admin` : baseTitleRef.current;
    return () => {
      document.title = baseTitleRef.current;
    };
  }, [auth, data]);

  // Keep the studio fresh: new orders and messages show up without a manual refresh.
  useEffect(() => {
    if (auth !== "authed") return;
    const tick = () => {
      if (document.visibilityState !== "visible") return;
      if (tab === "settings") return;
      void loadData({ silent: true });
    };
    const id = window.setInterval(tick, 15000);
    window.addEventListener("focus", tick);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearInterval(id);
      window.removeEventListener("focus", tick);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [auth, tab, loadData]);

  useEffect(() => {
    setSidebarOpen(false);
  }, [tab]);

  const refresh = useCallback(async () => {
    await loadData();
  }, [loadData]);

  const onLoggedIn = useCallback(async () => {
    setAuth("loading");
    const ok = await loadData();
    if (ok) showToast("Welcome back to your studio.");
    else if (dataError) showToast("Signed in, but store data could not be loaded.", "error");
  }, [loadData, showToast, dataError]);

  const logout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } catch {
      // still clear the local state
    }
    setData(null);
    setAuth("guest");
    setTab("overview");
    setToast(null);
    seenOrdersRef.current = null;
  };

  if (auth === "loading" && !data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream">
        <div className="flex flex-col items-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-gold/30 bg-ivory shadow-card">
            <Image src="/images/logo-mark.png" alt="Deepamrit" width={128} height={128} className="h-11 w-11" />
          </div>
          <div className="mt-5 flex items-center gap-2 text-[12px] font-medium tracking-[0.08em] text-clay uppercase">
            <Spinner /> Opening the studio…
          </div>
        </div>
      </div>
    );
  }

  if (auth === "guest") {
    return <LoginScreen onSuccess={onLoggedIn} />;
  }

  const meta = TAB_META[tab];
  const newOrders = data?.orders.filter((o) => o.status === "new").length ?? 0;
  const unreadMessages = data?.messages.filter((m) => !m.read).length ?? 0;

  const badgeFor = (id: Tab): number => {
    if (id === "orders") return newOrders;
    if (id === "messages") return unreadMessages;
    return 0;
  };

  return (
    <div className="min-h-screen bg-[#f6efe3] text-espresso">
      {/* Mobile sidebar backdrop */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.button
            type="button"
            aria-label="Close navigation"
            onClick={() => setSidebarOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[65] h-full w-full cursor-default bg-espresso/45 backdrop-blur-[2px] lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-[70] flex w-[268px] flex-col bg-espresso text-cream transition-transform duration-300 ease-out lg:z-40 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          backgroundImage:
            "radial-gradient(70% 45% at 10% 0%, rgba(217,106,31,0.22), transparent 60%), linear-gradient(180deg, #2b170e 0%, #23120b 100%)",
        }}
      >
        <div className="flex items-center justify-between px-5 pt-6 pb-5">
          <Link href="/admin" className="flex items-center gap-3" onClick={() => setTab("overview")}>
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cream shadow-card">
              <Image src="/images/logo-mark.png" alt="" width={128} height={128} className="h-8 w-8" />
            </span>
            <span>
              <span className="block font-display text-[1.55rem] leading-none font-semibold text-cream">Deepamrit</span>
              <span className="mt-1 block text-[8.5px] font-semibold tracking-[0.24em] text-gold uppercase">
                Admin Studio
              </span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/15 text-cream/70 lg:hidden"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>

        <nav aria-label="Admin sections" className="mt-4 flex-1 overflow-y-auto px-3.5">
          <p className="px-3 pb-2 text-[9.5px] font-bold tracking-[0.22em] text-cream/35 uppercase">Workspace</p>
          <ul className="space-y-1">
            {NAV.map((item) => {
              const active = tab === item.id;
              const badge = badgeFor(item.id);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setTab(item.id);
                      if (item.id !== "settings") void loadData({ silent: true });
                    }}
                    aria-current={active ? "page" : undefined}
                    className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13.5px] font-medium transition-all duration-200 ${
                      active
                        ? "border border-cream/10 bg-cream/[0.09] text-cream shadow-sm"
                        : "border border-transparent text-cream/60 hover:bg-cream/[0.05] hover:text-cream"
                    }`}
                  >
                    <item.icon
                      className={`h-[18px] w-[18px] shrink-0 transition-colors ${active ? "text-flame" : "text-cream/45 group-hover:text-gold"}`}
                      aria-hidden
                    />
                    <span className="flex-1">{item.label}</span>
                    {badge > 0 && (
                      <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-saffron px-1.5 text-[10px] font-bold text-white">
                        {badge > 99 ? "99+" : badge}
                      </span>
                    )}
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-flame" />}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-7 rounded-2xl border border-gold/20 bg-cream/[0.04] p-4">
            <p className="text-[9.5px] font-bold tracking-[0.2em] text-gold uppercase">Store status</p>
            <div className="mt-2.5 flex items-center gap-2 text-[13px] font-medium text-cream/85">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#8fb07f]" />
              </span>
              Live on the web
            </div>
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-cream/65 transition-colors hover:text-flame"
            >
              Visit storefront
              <ExternalLink className="h-3 w-3" aria-hidden />
            </Link>
          </div>
        </nav>

        <div className="border-t border-cream/10 p-3.5">
          <div className="flex items-center gap-3 rounded-xl px-2.5 py-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/20 font-display text-base font-semibold text-butter">
              D
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12.5px] font-semibold text-cream">Store owner</p>
              <p className="truncate text-[10.5px] text-cream/45">Admin access</p>
            </div>
          </div>
          <button
            type="button"
            onClick={logout}
            className="mt-2 flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[12.5px] font-medium text-cream/60 transition-colors hover:bg-cream/[0.06] hover:text-cream"
          >
            <LogOut className="h-4 w-4" aria-hidden />
            Sign out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="lg:pl-[268px]">
        <header className="sticky top-0 z-30 border-b border-espresso/8 bg-[#f6efe3]/90 backdrop-blur-xl">
          <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-9">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open navigation"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-espresso/12 bg-ivory text-espresso lg:hidden"
              >
                <Menu className="h-[18px] w-[18px]" aria-hidden />
              </button>
              <div className="min-w-0">
                <p className="text-[9.5px] font-bold tracking-[0.2em] text-saffron uppercase">{meta.crumb}</p>
                <h1 className="truncate font-display text-[1.55rem] leading-tight font-semibold text-espresso sm:text-[1.75rem]">
                  {meta.label}
                </h1>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => void refresh()}
                aria-label="Refresh store data"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-espresso/12 bg-ivory text-clay transition-colors hover:border-espresso/30 hover:text-espresso"
              >
                <RefreshCw className="h-4 w-4" aria-hidden />
              </button>
              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm hidden !border-espresso/15 !bg-ivory sm:inline-flex"
              >
                View store
                <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-9 lg:py-8">
          {dataError && (
            <div
              role="alert"
              className="mb-5 flex flex-col gap-3 rounded-2xl border border-maroon/20 bg-maroon/[0.06] px-4 py-3.5 text-sm text-maroon sm:flex-row sm:items-center sm:justify-between"
            >
              <span className="flex items-start gap-2">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                {dataError}
              </span>
              <button
                type="button"
                onClick={() => void refresh()}
                className="btn btn-sm self-start !border-maroon/25 !bg-transparent !text-maroon hover:!bg-maroon hover:!text-cream sm:self-auto"
              >
                Try again
              </button>
            </div>
          )}

          {!data ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="h-32 animate-pulse rounded-[1.5rem] border border-espresso/8 bg-ivory" />
              ))}
              <div className="h-80 animate-pulse rounded-[1.5rem] border border-espresso/8 bg-ivory sm:col-span-2 lg:col-span-4" />
            </div>
          ) : (
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {tab === "overview" && (
                <OverviewPanel
                  data={data}
                  newOrders={newOrders}
                  unreadMessages={unreadMessages}
                  onNavigate={(next) => {
                    setTab(next);
                    if (next !== "settings") void loadData({ silent: true });
                  }}
                />
              )}
              {tab === "products" && (
                <ProductsPanel products={data.catalog.products} onRefresh={refresh} toast={showToast} />
              )}
              {tab === "orders" && <OrdersPanel orders={data.orders} onRefresh={refresh} toast={showToast} />}
              {tab === "messages" && (
                <MessagesPanel messages={data.messages} onRefresh={refresh} toast={showToast} />
              )}
              {tab === "settings" && (
                <SettingsPanel settings={data.catalog.settings} onRefresh={refresh} toast={showToast} />
              )}
            </motion.div>
          )}
        </main>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 left-1/2 z-[130] flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-2.5 rounded-full border border-white/10 bg-espresso px-5 py-3 text-[13px] font-medium text-cream shadow-soft sm:left-auto sm:right-6 sm:translate-x-0"
          >
            {toast.kind === "success" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#9fbf8f]" aria-hidden />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0 text-[#f0a48c]" aria-hidden />
            )}
            {toast.message}
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="ml-1 rounded-full p-0.5 text-cream/50 transition-colors hover:text-cream"
            >
              <X className="h-3.5 w-3.5" aria-hidden />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
