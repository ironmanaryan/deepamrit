"use client";

import { useDeferredValue, useMemo, useState } from "react";
import Image from "next/image";
import {
  Check,
  ChevronRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  ShoppingBag,
  StickyNote,
  X,
} from "lucide-react";
import { AdminEmpty, Card, CloseButton, PanelHeader, SideDrawer, Spinner, StatusPill } from "./ui";
import { formatDate, formatDateTime, formatINR, whatsappLink } from "@/lib/format";
import {
  ORDER_STATUSES,
  ORDER_STATUS_LABELS,
  PAYMENT_LABELS,
  type Order,
  type OrderStatus,
} from "@/lib/types";

type ToastFn = (message: string, kind?: "success" | "error") => void;

type OrdersPanelProps = {
  orders: Order[];
  onRefresh: () => Promise<void>;
  toast: ToastFn;
};

const FLOW: OrderStatus[] = ["new", "confirmed", "packed", "shipped", "delivered"];

async function parseError(response: Response): Promise<string> {
  const data = (await response.json().catch(() => ({}))) as { error?: string };
  return data.error || "Something went wrong. Please try again.";
}

export default function OrdersPanel({ orders, onRefresh, toast }: OrdersPanelProps) {
  const [filter, setFilter] = useState<"all" | OrderStatus>("all");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [selected, setSelected] = useState<Order | null>(null);
  const [nextStatus, setNextStatus] = useState<OrderStatus>("new");
  const [updating, setUpdating] = useState(false);

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: orders.length };
    for (const status of ORDER_STATUSES) result[status] = 0;
    for (const order of orders) result[order.status] = (result[order.status] ?? 0) + 1;
    return result;
  }, [orders]);

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesStatus = filter === "all" || order.status === filter;
      const matchesQuery =
        !q ||
        order.id.toLowerCase().includes(q) ||
        order.customer.name.toLowerCase().includes(q) ||
        order.customer.phone.includes(q) ||
        order.customer.city.toLowerCase().includes(q) ||
        order.customer.state.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [orders, filter, deferredQuery]);

  const openOrder = (order: Order) => {
    setSelected(order);
    setNextStatus(order.status);
  };

  const updateStatus = async () => {
    if (!selected || nextStatus === selected.status) return;
    setUpdating(true);
    try {
      const response = await fetch(`/api/admin/orders/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!response.ok) throw new Error(await parseError(response));
      const data = (await response.json()) as { order: Order };
      setSelected(data.order);
      setNextStatus(data.order.status);
      await onRefresh();
      toast(`Order ${data.order.id} marked as ${ORDER_STATUS_LABELS[data.order.status].toLowerCase()}.`);
    } catch (error) {
      toast(error instanceof Error ? error.message : "Could not update the order status.", "error");
    } finally {
      setUpdating(false);
    }
  };

  const hasFilters = filter !== "all" || query.trim() !== "";
  const clearFilters = () => {
    setFilter("all");
    setQuery("");
  };

  const currentIndex = selected ? FLOW.indexOf(selected.status) : -1;

  return (
    <div>
      <PanelHeader
        eyebrow="Fulfilment"
        title="Orders"
        text="See every order, check customer details and keep customers updated as their order moves forward."
      />

      <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {(["all", ...ORDER_STATUSES] as const).map((status) => {
            const active = filter === status;
            const label = status === "all" ? "All orders" : ORDER_STATUS_LABELS[status];
            return (
              <button
                key={status}
                type="button"
                onClick={() => setFilter(status)}
                aria-pressed={active}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-[11px] font-semibold tracking-[0.05em] uppercase transition-all duration-200 ${
                  active
                    ? "border-espresso bg-espresso text-cream"
                    : "border-espresso/12 bg-ivory text-clay hover:border-espresso/30 hover:text-espresso"
                }`}
              >
                {label}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[9.5px] font-bold tabular-nums ${
                    active ? "bg-cream/15 text-cream" : "bg-sand text-clay"
                  }`}
                >
                  {counts[status] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:max-w-[280px]">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-clay" aria-hidden />
          <label htmlFor="admin-order-search" className="sr-only">
            Search orders
          </label>
          <input
            id="admin-order-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search ID, name, phone, city…"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="search"
            className="field !min-h-[44px] !w-full !rounded-full !bg-ivory !py-2.5 !pr-11 !pl-10 !text-[16px] sm:!text-[13px]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-sand text-clay transition-colors hover:bg-espresso hover:text-cream"
            >
              <X className="h-3.5 w-3.5" aria-hidden />
            </button>
          )}
        </div>
      </div>

      <Card className="mt-4 overflow-hidden">
        {orders.length === 0 ? (
          <AdminEmpty
            icon={<ShoppingBag className="h-6 w-6" aria-hidden />}
            title="No orders yet."
            text="When a customer places an order on your storefront, it will appear here with their contact details, items and delivery address."
          />
        ) : filtered.length === 0 ? (
          <AdminEmpty
            icon={<Search className="h-6 w-6" aria-hidden />}
            title="No orders match this view."
            text="Try a different status or search term."
            action={
              hasFilters ? (
                <button type="button" onClick={clearFilters} className="btn btn-outline btn-sm">
                  Clear filters
                </button>
              ) : undefined
            }
          />
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[820px] text-left">
                <thead>
                  <tr className="border-b border-espresso/8 bg-cream/45 text-[9.5px] font-bold tracking-[0.14em] text-clay uppercase">
                    <th className="px-5 py-3.5">Order</th>
                    <th className="px-3 py-3.5">Customer</th>
                    <th className="px-3 py-3.5">Items</th>
                    <th className="px-3 py-3.5 text-right">Total</th>
                    <th className="px-3 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">View</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-espresso/8">
                  {filtered.map((order) => {
                    const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
                    return (
                      <tr
                        key={order.id}
                        onClick={() => openOrder(order)}
                        className="cursor-pointer align-middle transition-colors hover:bg-cream/40"
                      >
                        <td className="px-5 py-4">
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation();
                              openOrder(order);
                            }}
                            className="text-left text-[13.5px] font-semibold text-espresso hover:text-saffron"
                          >
                            {order.id}
                          </button>
                          <p className="mt-0.5 text-[11px] text-clay">{formatDate(order.createdAt)}</p>
                          <span
                            className={`mt-1.5 inline-flex rounded-full px-2 py-0.5 text-[9px] font-bold tracking-[0.08em] uppercase ${
                              order.payment === "upi"
                                ? "bg-leaf/10 text-leaf"
                                : "bg-gold/15 text-[#8a6625]"
                            }`}
                          >
                            {order.payment === "upi" ? "UPI" : "COD"}
                          </span>
                        </td>
                        <td className="px-3 py-4">
                          <p className="text-[13px] font-medium text-espresso">{order.customer.name}</p>
                          <p className="mt-0.5 text-[11px] text-clay">
                            {order.customer.phone} • {order.customer.city}
                          </p>
                        </td>
                        <td className="px-3 py-4">
                          <p className="max-w-[190px] truncate text-[12.5px] text-clay">
                            {order.items[0]?.name}
                            {order.items.length > 1 ? ` +${order.items.length - 1} more` : ""}
                          </p>
                          <p className="mt-0.5 text-[11px] text-clay/70">
                            {itemCount} {itemCount === 1 ? "item" : "items"}
                          </p>
                        </td>
                        <td className="px-3 py-4 text-right text-[13.5px] font-semibold text-espresso tabular-nums">
                          {formatINR(order.total)}
                        </td>
                        <td className="px-3 py-4">
                          <StatusPill status={order.status} />
                        </td>
                        <td className="px-5 py-4 text-right">
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation();
                              openOrder(order);
                            }}
                            aria-label={`View order ${order.id}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-espresso/12 bg-ivory text-clay transition-colors hover:border-espresso hover:bg-espresso hover:text-cream"
                          >
                            <ChevronRight className="h-4 w-4" aria-hidden />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <ul className="divide-y divide-espresso/8 md:hidden">
              {filtered.map((order) => {
                const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
                return (
                  <li key={order.id}>
                    <button
                      type="button"
                      onClick={() => openOrder(order)}
                      className="flex w-full items-start gap-3 p-4 text-left transition-colors hover:bg-cream/40"
                    >
                      <span className="relative h-14 w-12 shrink-0 overflow-hidden rounded-xl bg-sand">
                        {order.items[0] && (
                          <Image src={order.items[0].image} alt="" fill sizes="48px" className="object-cover" />
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="text-[13px] font-semibold text-espresso">{order.id}</span>
                          <StatusPill status={order.status} />
                        </span>
                        <span className="mt-1 block text-[12.5px] font-medium text-espresso">
                          {order.customer.name} • {formatINR(order.total)}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-clay">
                          {formatDate(order.createdAt)} • {itemCount} {itemCount === 1 ? "item" : "items"} •{" "}
                          {order.customer.city} • {order.payment === "upi" ? "UPI" : "COD"}
                        </span>
                      </span>
                      <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-clay" aria-hidden />
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </Card>

      {/* Order detail drawer */}
      <SideDrawer
        open={Boolean(selected)}
        onClose={() => {
          if (!updating) setSelected(null);
        }}
        labelledBy="order-drawer-title"
        widthClass="sm:max-w-[560px]"
      >
        {selected && (
          <>
            <div className="flex items-start justify-between gap-4 border-b border-espresso/8 px-5 py-5 sm:px-7">
              <div>
                <p className="text-[10px] font-bold tracking-[0.22em] text-saffron uppercase">Order details</p>
                <h2
                  id="order-drawer-title"
                  className="mt-1 font-display text-[2rem] leading-none font-semibold tracking-wide text-espresso"
                >
                  {selected.id}
                </h2>
                <p className="mt-2 text-[12px] text-clay">Placed on {formatDateTime(selected.createdAt)}</p>
              </div>
              <CloseButton onClick={() => setSelected(null)} />
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-6 sm:px-7">
              {/* Status */}
              <div className="rounded-2xl border border-espresso/8 bg-ivory p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[10px] font-bold tracking-[0.18em] text-saffron uppercase">Order status</h3>
                  <StatusPill status={selected.status} />
                </div>

                {selected.status === "cancelled" ? (
                  <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-maroon/15 bg-maroon/[0.05] px-3.5 py-3 text-[12.5px] text-maroon">
                    <X className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                    This order is cancelled. You can still change its status below if it was cancelled by mistake.
                  </div>
                ) : (
                  <ol className="mt-5 flex items-start justify-between gap-1">
                    {FLOW.map((step, index) => {
                      const done = index < currentIndex;
                      const current = index === currentIndex;
                      return (
                        <li key={step} className="relative flex flex-1 flex-col items-center text-center">
                          {index > 0 && (
                            <span
                              className={`absolute top-[11px] right-1/2 h-[2px] w-full ${
                                index <= currentIndex ? "bg-leaf" : "bg-espresso/10"
                              }`}
                              aria-hidden
                            />
                          )}
                          <span
                            className={`relative z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 text-[10px] font-bold transition-colors ${
                              done
                                ? "border-leaf bg-leaf text-white"
                                : current
                                  ? "border-saffron bg-saffron text-white"
                                  : "border-espresso/15 bg-ivory text-clay/60"
                            }`}
                          >
                            {done ? <Check className="h-3 w-3" strokeWidth={3} aria-hidden /> : index + 1}
                          </span>
                          <span
                            className={`mt-2 text-[9.5px] leading-tight font-semibold tracking-[0.04em] uppercase ${
                              current ? "text-espresso" : done ? "text-leaf" : "text-clay/60"
                            }`}
                          >
                            {ORDER_STATUS_LABELS[step]}
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                )}

                <div className="mt-5 border-t border-espresso/8 pt-4">
                  <label htmlFor="order-status-select" className="field-label">
                    Update status
                  </label>
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <select
                      id="order-status-select"
                      value={nextStatus}
                      onChange={(event) => setNextStatus(event.target.value as OrderStatus)}
                      disabled={updating}
                      className="field !py-2.5 text-[13px] sm:flex-1"
                    >
                      {ORDER_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {ORDER_STATUS_LABELS[status]}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => void updateStatus()}
                      disabled={updating || nextStatus === selected.status}
                      className="btn btn-primary btn-sm shrink-0"
                    >
                      {updating ? (
                        <>
                          <Spinner /> Updating…
                        </>
                      ) : (
                        "Update status"
                      )}
                    </button>
                  </div>
                  {nextStatus === selected.status && (
                    <p className="mt-2 text-[11px] text-clay/80">Choose a new status to enable the update button.</p>
                  )}
                </div>
              </div>

              {/* Customer */}
              <div className="rounded-2xl border border-espresso/8 bg-ivory p-4 sm:p-5">
                <h3 className="text-[10px] font-bold tracking-[0.18em] text-saffron uppercase">Customer &amp; delivery</h3>
                <p className="mt-3 font-display text-[1.5rem] leading-none font-semibold text-espresso">
                  {selected.customer.name}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={`tel:${selected.customer.phone}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-espresso/12 bg-cream/60 px-3 py-1.5 text-[12px] font-medium text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-cream"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden />
                    {selected.customer.phone}
                  </a>
                  <a
                    href={whatsappLink(
                      selected.customer.phone,
                      `Namaste ${selected.customer.name}, this is Deepamrit regarding your order ${selected.id}.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-leaf/25 bg-leaf/10 px-3 py-1.5 text-[12px] font-medium text-leaf transition-colors hover:bg-leaf hover:text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden />
                    WhatsApp
                  </a>
                  {selected.customer.email && (
                    <a
                      href={`mailto:${selected.customer.email}`}
                      className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-espresso/12 bg-cream/60 px-3 py-1.5 text-[12px] font-medium text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-cream"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden />
                      <span className="truncate">{selected.customer.email}</span>
                    </a>
                  )}
                </div>

                <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-cream/60 px-3.5 py-3 text-[13px] leading-relaxed text-clay">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-saffron" aria-hidden />
                  <span>
                    <span className="block font-medium text-espresso">{selected.customer.address}</span>
                    {selected.customer.city}, {selected.customer.state} — {selected.customer.pincode}
                  </span>
                </div>

                {selected.customer.notes && (
                  <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-gold/25 bg-gold/[0.07] px-3.5 py-3 text-[13px] leading-relaxed text-cocoa">
                    <StickyNote className="mt-0.5 h-4 w-4 shrink-0 text-[#8a6625]" aria-hidden />
                    <span>
                      <span className="block text-[10px] font-bold tracking-[0.14em] text-[#8a6625] uppercase">
                        Order note
                      </span>
                      {selected.customer.notes}
                    </span>
                  </div>
                )}
              </div>

              {/* Items */}
              <div className="rounded-2xl border border-espresso/8 bg-ivory p-4 sm:p-5">
                <h3 className="text-[10px] font-bold tracking-[0.18em] text-saffron uppercase">
                  Items ({selected.items.reduce((sum, item) => sum + item.quantity, 0)})
                </h3>
                <ul className="mt-3 divide-y divide-espresso/8">
                  {selected.items.map((item) => (
                    <li key={item.productId} className="flex items-center gap-3.5 py-3.5 first:pt-1 last:pb-1">
                      <span className="relative h-[66px] w-[52px] shrink-0 overflow-hidden rounded-xl bg-sand">
                        <Image src={item.image} alt="" fill sizes="52px" className="object-cover" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[13.5px] leading-tight font-semibold text-espresso">{item.name}</p>
                        <p className="mt-1 text-[11px] text-clay">
                          {item.weight} • {formatINR(item.price)} × {item.quantity}
                        </p>
                      </div>
                      <p className="shrink-0 text-[13.5px] font-semibold text-espresso tabular-nums">
                        {formatINR(item.price * item.quantity)}
                      </p>
                    </li>
                  ))}
                </ul>

                <dl className="mt-3 space-y-2 border-t border-dashed border-espresso/15 pt-4 text-[13px]">
                  <div className="flex justify-between text-clay">
                    <dt>Subtotal</dt>
                    <dd className="font-medium text-espresso tabular-nums">{formatINR(selected.subtotal)}</dd>
                  </div>
                  <div className="flex justify-between text-clay">
                    <dt>Shipping</dt>
                    <dd className="font-medium text-espresso tabular-nums">
                      {selected.shipping === 0 ? "Free" : formatINR(selected.shipping)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-espresso/8 pt-2.5">
                    <dt className="font-display text-[1.5rem] font-semibold text-espresso">Total</dt>
                    <dd className="font-display text-[1.5rem] font-semibold text-espresso tabular-nums">
                      {formatINR(selected.total)}
                    </dd>
                  </div>
                </dl>
                <p className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-cream/70 px-3.5 py-2.5 text-[12px] text-clay">
                  <span>
                    Payment method:{" "}
                    <strong className="font-semibold text-espresso">
                      {PAYMENT_LABELS[selected.payment] ?? PAYMENT_LABELS.cod}
                    </strong>
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[9.5px] font-bold tracking-[0.08em] uppercase ${
                      selected.payment === "upi" ? "bg-leaf/10 text-leaf" : "bg-gold/15 text-[#8a6625]"
                    }`}
                  >
                    {selected.payment === "upi" ? "Verify payment" : "Collect on delivery"}
                  </span>
                </p>
              </div>
            </div>

            <div className="border-t border-espresso/8 bg-cream px-5 py-4 sm:px-7">
              <button type="button" onClick={() => setSelected(null)} disabled={updating} className="btn btn-outline btn-sm w-full">
                Close order
              </button>
            </div>
          </>
        )}
      </SideDrawer>
    </div>
  );
}
