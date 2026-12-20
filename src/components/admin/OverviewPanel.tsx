"use client";

import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  IndianRupee,
  MessageSquare,
  Package,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";
import { AdminEmpty, Card, StatusPill } from "./ui";
import { formatDate, formatINR } from "@/lib/format";
import type { AdminData } from "@/lib/types";

type OverviewTab = "overview" | "products" | "orders" | "messages" | "settings";

type OverviewPanelProps = {
  data: AdminData;
  newOrders: number;
  unreadMessages: number;
  onNavigate: (tab: OverviewTab) => void;
};

export default function OverviewPanel({ data, newOrders, unreadMessages, onNavigate }: OverviewPanelProps) {
  const { orders, catalog, messages } = data;
  const products = catalog.products;

  const activeOrders = orders.filter((order) => order.status !== "cancelled");
  const revenue = activeOrders.reduce((sum, order) => sum + order.total, 0);
  const liveProducts = products.filter((p) => p.inStock && p.stock > 0);
  const lowStock = products
    .filter((p) => p.stock <= 5 || !p.inStock)
    .sort((a, b) => a.stock - b.stock)
    .slice(0, 5);

  const today = new Date();
  const todayLabel = today.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });

  const days = Array.from({ length: 7 }, (_, index) => {
    const day = new Date();
    day.setHours(0, 0, 0, 0);
    day.setDate(day.getDate() - (6 - index));
    return day;
  });
  const dayStats = days.map((day) => {
    const next = new Date(day);
    next.setDate(day.getDate() + 1);
    const total = activeOrders
      .filter((order) => {
        const time = new Date(order.createdAt).getTime();
        return time >= day.getTime() && time < next.getTime();
      })
      .reduce((sum, order) => sum + order.total, 0);
    return {
      label: day.toLocaleDateString("en-IN", { weekday: "short" }),
      dateLabel: day.toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
      total,
    };
  });
  const weekTotal = dayStats.reduce((sum, day) => sum + day.total, 0);
  const maxDay = Math.max(1, ...dayStats.map((day) => day.total));

  const activity = [
    ...orders.map((order) => ({
      id: `o-${order.id}`,
      kind: "order" as const,
      title: `New order ${order.id} — ${order.customer.name}`,
      detail: `${formatINR(order.total)} • ${order.payment === "upi" ? "UPI" : "COD"} • ${order.customer.city}`,
      at: order.createdAt,
    })),
    ...messages.map((message) => ({
      id: `m-${message.id}`,
      kind: "message" as const,
      title: `Message from ${message.name}`,
      detail: `${message.subject}${message.read ? "" : " • unread"}`,
      at: message.createdAt,
    })),
  ]
    .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
    .slice(0, 6);

  const stats = [
    {
      label: "Total revenue",
      value: formatINR(revenue),
      hint: `${activeOrders.length} active ${activeOrders.length === 1 ? "order" : "orders"}`,
      icon: IndianRupee,
      tone: "bg-saffron/12 text-saffron",
    },
    {
      label: "Orders",
      value: String(orders.length),
      hint: newOrders > 0 ? `${newOrders} new to confirm` : "All caught up",
      icon: ShoppingBag,
      tone: "bg-gold/15 text-[#8a6625]",
    },
    {
      label: "Products live",
      value: String(liveProducts.length),
      hint: `of ${products.length} in your catalogue`,
      icon: Package,
      tone: "bg-leaf/10 text-leaf",
    },
    {
      label: "Unread messages",
      value: String(messages.filter((m) => !m.read).length),
      hint: unreadMessages > 0 ? `${unreadMessages} waiting for a reply` : "Inbox is clear",
      icon: MessageSquare,
      tone: "bg-maroon/8 text-maroon",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[10px] font-bold tracking-[0.22em] text-saffron uppercase">Dashboard</p>
          <h2 className="mt-1.5 font-display text-[2.3rem] leading-none font-semibold text-espresso sm:text-[2.8rem]">
            Your store at a glance.
          </h2>
          <p className="mt-2 text-[13px] text-clay">{todayLabel}</p>
        </div>
        {newOrders > 0 && (
          <button
            type="button"
            onClick={() => onNavigate("orders")}
            className="group inline-flex w-fit items-center gap-2.5 rounded-full border border-saffron/25 bg-saffron/10 px-4 py-2.5 text-[12.5px] font-semibold text-saffron transition-colors hover:bg-saffron hover:text-white"
          >
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-saffron px-1.5 text-[10px] font-bold text-white group-hover:bg-white group-hover:text-saffron">
              {newOrders}
            </span>
            {newOrders === 1 ? "New order needs confirmation" : "New orders need confirmation"}
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </button>
        )}
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold tracking-[0.16em] text-clay uppercase">{stat.label}</p>
                <p className="mt-3 font-display text-[2.4rem] leading-none font-semibold text-espresso tabular-nums">
                  {stat.value}
                </p>
              </div>
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${stat.tone}`}>
                <stat.icon className="h-[18px] w-[18px]" aria-hidden />
              </span>
            </div>
            <p className="mt-3 text-[12px] text-clay">{stat.hint}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
        {/* Recent orders */}
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-espresso/8 px-5 py-4 sm:px-6">
            <div>
              <h3 className="font-display text-[1.5rem] leading-none font-semibold text-espresso">Recent orders</h3>
              <p className="mt-1.5 text-[12px] text-clay">The latest activity from your storefront.</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("orders")}
              className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold tracking-[0.1em] text-saffron uppercase transition-colors hover:text-espresso"
            >
              View all
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </button>
          </div>

          {orders.length === 0 ? (
            <AdminEmpty
              icon={<ShoppingBag className="h-6 w-6" aria-hidden />}
              title="No orders yet."
              text="When a customer places an order, it will appear here with their details, items and delivery address."
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left">
                <thead>
                  <tr className="border-b border-espresso/8 bg-cream/40 text-[9.5px] font-bold tracking-[0.14em] text-clay uppercase">
                    <th className="px-5 py-3 sm:px-6">Order</th>
                    <th className="px-3 py-3">Customer</th>
                    <th className="px-3 py-3">Date</th>
                    <th className="px-3 py-3 text-right">Total</th>
                    <th className="px-5 py-3 text-right sm:px-6">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-espresso/8">
                  {orders.slice(0, 5).map((order) => (
                    <tr key={order.id} className="text-[13px] transition-colors hover:bg-cream/40">
                      <td className="px-5 py-3.5 font-semibold text-espresso sm:px-6">{order.id}</td>
                      <td className="px-3 py-3.5">
                        <p className="font-medium text-espresso">{order.customer.name}</p>
                        <p className="mt-0.5 text-[11px] text-clay">
                          {order.customer.city}, {order.customer.state}
                        </p>
                      </td>
                      <td className="px-3 py-3.5 text-clay">{formatDate(order.createdAt)}</td>
                      <td className="px-3 py-3.5 text-right font-semibold text-espresso tabular-nums">
                        {formatINR(order.total)}
                      </td>
                      <td className="px-5 py-3.5 text-right sm:px-6">
                        <StatusPill status={order.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <div className="space-y-5">
          {/* 7-day chart */}
          <Card className="p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-[1.5rem] leading-none font-semibold text-espresso">Last 7 days</h3>
                <p className="mt-1.5 text-[12px] text-clay">Order value, excluding cancelled orders.</p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-saffron/12 text-saffron">
                <BarChart3 className="h-4 w-4" aria-hidden />
              </span>
            </div>

            <div className="mt-5 flex items-end justify-between">
              <p className="font-display text-[2rem] leading-none font-semibold text-espresso tabular-nums">
                {formatINR(weekTotal)}
              </p>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-clay">
                <TrendingUp className="h-3.5 w-3.5 text-leaf" aria-hidden />
                7-day total
              </span>
            </div>

            <div className="mt-6 flex h-36 items-end gap-2">
              {dayStats.map((day) => {
                const height = day.total > 0 ? Math.max(10, Math.round((day.total / maxDay) * 100)) : 5;
                return (
                  <div key={day.dateLabel} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                    <div className="group relative flex w-full flex-1 items-end">
                      <div
                        className={`w-full rounded-t-lg transition-all duration-500 ${
                          day.total > 0
                            ? "bg-gradient-to-t from-saffron to-flame hover:from-[#b95412]"
                            : "bg-espresso/8"
                        }`}
                        style={{ height: `${height}%` }}
                        title={`${day.dateLabel}: ${formatINR(day.total)}`}
                      />
                    </div>
                    <span className="text-[10px] font-semibold tracking-[0.04em] text-clay uppercase">{day.label}</span>
                  </div>
                );
              })}
            </div>
            {weekTotal === 0 && (
              <p className="mt-4 rounded-xl bg-cream/70 px-3 py-2.5 text-center text-[11.5px] text-clay">
                No orders in the last 7 days. New orders will show up here.
              </p>
            )}
          </Card>

          {/* Low stock */}
          <Card className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-[1.5rem] leading-none font-semibold text-espresso">Stock watch</h3>
                <p className="mt-1.5 text-[12px] text-clay">Products that need a little attention.</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("products")}
                className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold tracking-[0.1em] text-saffron uppercase transition-colors hover:text-espresso"
              >
                Manage
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </button>
            </div>

            {lowStock.length === 0 ? (
              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-leaf/15 bg-leaf/[0.06] px-4 py-3.5 text-[13px] text-leaf">
                <Package className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                All products are available and well stocked.
              </div>
            ) : (
              <ul className="mt-4 divide-y divide-espresso/8">
                {lowStock.map((product) => (
                  <li key={product.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                    <span className="relative h-12 w-10 shrink-0 overflow-hidden rounded-lg bg-sand">
                      <Image src={product.image} alt="" fill sizes="40px" className="object-cover" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-semibold text-espresso">{product.name}</p>
                      <p className="mt-0.5 text-[11px] text-clay">
                        {product.stock <= 0 || !product.inStock
                          ? "Out of stock"
                          : `Only ${product.stock} unit${product.stock === 1 ? "" : "s"} left`}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-[0.06em] uppercase ${
                        product.stock <= 0 || !product.inStock
                          ? "bg-maroon/8 text-maroon"
                          : "bg-gold/15 text-[#83601f]"
                      }`}
                    >
                      {product.stock <= 0 ? "Restock" : `${product.stock} left`}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
          {/* Activity */}
          <Card className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-[1.5rem] leading-none font-semibold text-espresso">Recent activity</h3>
                <p className="mt-1.5 text-[12px] text-clay">All orders and messages in one feed.</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("messages")}
                className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold tracking-[0.1em] text-saffron uppercase transition-colors hover:text-espresso"
              >
                Inbox
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </button>
            </div>

            {activity.length === 0 ? (
              <p className="mt-4 rounded-xl bg-cream/70 px-3.5 py-3 text-[12.5px] text-clay">
                No activity yet. New orders and messages will appear here.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-espresso/8">
                {activity.map((item) => (
                  <li key={item.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                        item.kind === "order" ? "bg-saffron/12 text-saffron" : "bg-leaf/10 text-leaf"
                      }`}
                    >
                      {item.kind === "order" ? (
                        <ShoppingBag className="h-4 w-4" aria-hidden />
                      ) : (
                        <MessageSquare className="h-4 w-4" aria-hidden />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-semibold text-espresso">{item.title}</span>
                      <span className="mt-0.5 block truncate text-[11.5px] text-clay">{item.detail}</span>
                    </span>
                    <span className="shrink-0 text-[10.5px] text-clay/80">{formatDate(item.at)}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
          {/* Activity */}
          <Card className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-[1.5rem] leading-none font-semibold text-espresso">Recent activity</h3>
                <p className="mt-1.5 text-[12px] text-clay">All orders and messages in one feed.</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("messages")}
                className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold tracking-[0.1em] text-saffron uppercase transition-colors hover:text-espresso"
              >
                Inbox
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </button>
            </div>

            {activity.length === 0 ? (
              <p className="mt-4 rounded-xl bg-cream/70 px-3.5 py-3 text-[12.5px] text-clay">
                No activity yet. New orders and messages will appear here.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-espresso/8">
                {activity.map((item) => (
                  <li key={item.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                        item.kind === "order" ? "bg-saffron/12 text-saffron" : "bg-leaf/10 text-leaf"
                      }`}
                    >
                      {item.kind === "order" ? (
                        <ShoppingBag className="h-4 w-4" aria-hidden />
                      ) : (
                        <MessageSquare className="h-4 w-4" aria-hidden />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-semibold text-espresso">{item.title}</span>
                      <span className="mt-0.5 block truncate text-[11.5px] text-clay">{item.detail}</span>
                    </span>
                    <span className="shrink-0 text-[10.5px] text-clay/80">{formatDate(item.at)}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
