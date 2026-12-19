"use client";

import { useMemo, useState } from "react";
import { Mail, MailOpen, Reply, Trash2 } from "lucide-react";
import { AdminEmpty, Card, ConfirmDialog, PanelHeader, Spinner } from "./ui";
import { formatDateTime } from "@/lib/format";
import type { Message } from "@/lib/types";

type ToastFn = (message: string, kind?: "success" | "error") => void;

type MessagesPanelProps = {
  messages: Message[];
  onRefresh: () => Promise<void>;
  toast: ToastFn;
};

async function parseError(response: Response): Promise<string> {
  const data = (await response.json().catch(() => ({}))) as { error?: string };
  return data.error || "Something went wrong. Please try again.";
}

export default function MessagesPanel({ messages, onRefresh, toast }: MessagesPanelProps) {
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<Message | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  const unreadCount = useMemo(() => messages.filter((m) => !m.read).length, [messages]);
  const filtered = useMemo(
    () => (filter === "unread" ? messages.filter((m) => !m.read) : messages),
    [messages, filter],
  );

  const toggleRead = async (message: Message) => {
    setBusyId(message.id);
    try {
      const response = await fetch(`/api/admin/messages/${message.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ read: !message.read }),
      });
      if (!response.ok) throw new Error(await parseError(response));
      await onRefresh();
      toast(message.read ? "Marked as unread." : "Marked as read.");
    } catch (error) {
      toast(error instanceof Error ? error.message : "Could not update the message.", "error");
    } finally {
      setBusyId(null);
    }
  };

  const confirmDelete = async () => {
    if (!deleting) return;
    setDeleteBusy(true);
    try {
      const response = await fetch(`/api/admin/messages/${deleting.id}`, { method: "DELETE" });
      if (!response.ok) throw new Error(await parseError(response));
      await onRefresh();
      toast("Message deleted.");
      setDeleting(null);
    } catch (error) {
      toast(error instanceof Error ? error.message : "Could not delete the message.", "error");
    } finally {
      setDeleteBusy(false);
    }
  };

  return (
    <div>
      <PanelHeader
        eyebrow="Inbox"
        title="Messages"
        text="Enquiries sent from the contact page on your storefront. Reply by email or mark them as read once handled."
        actions={
          unreadCount > 0 ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-saffron/25 bg-saffron/10 px-3.5 py-2 text-[11px] font-bold tracking-[0.08em] text-saffron uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-saffron" />
              {unreadCount} unread
            </span>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-leaf/20 bg-leaf/10 px-3.5 py-2 text-[11px] font-bold tracking-[0.08em] text-leaf uppercase">
              Inbox clear
            </span>
          )
        }
      />

      <div className="mt-5 flex items-center gap-2">
        {(["all", "unread"] as const).map((item) => {
          const active = filter === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              aria-pressed={active}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[11px] font-semibold tracking-[0.06em] uppercase transition-all duration-200 ${
                active
                  ? "border-espresso bg-espresso text-cream"
                  : "border-espresso/12 bg-ivory text-clay hover:border-espresso/30 hover:text-espresso"
              }`}
            >
              {item === "all" ? "All messages" : "Unread"}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[9.5px] font-bold tabular-nums ${
                  active ? "bg-cream/15 text-cream" : "bg-sand text-clay"
                }`}
              >
                {item === "all" ? messages.length : unreadCount}
              </span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <Card className="mt-4">
          <AdminEmpty
            icon={<Mail className="h-6 w-6" aria-hidden />}
            title={messages.length === 0 ? "No messages yet." : "No unread messages."}
            text={
              messages.length === 0
                ? "When a customer sends an enquiry from the contact page, it will land here."
                : "You have read every message in your inbox. Switch to All messages to see them again."
            }
            action={
              messages.length > 0 && filter === "unread" ? (
                <button type="button" onClick={() => setFilter("all")} className="btn btn-outline btn-sm">
                  View all messages
                </button>
              ) : undefined
            }
          />
        </Card>
      ) : (
        <ul className="mt-4 space-y-3.5">
          {filtered.map((message) => {
            const busy = busyId === message.id;
            return (
              <li key={message.id}>
                <Card
                  className={`p-5 transition-colors sm:p-6 ${
                    message.read ? "bg-ivory/70" : "border-saffron/25 bg-ivory"
                  }`}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex min-w-0 items-start gap-3.5">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-lg font-semibold ${
                          message.read ? "bg-sand text-clay" : "bg-saffron/15 text-saffron"
                        }`}
                      >
                        {message.name.trim().charAt(0).toUpperCase() || "?"}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-[14px] font-semibold text-espresso">{message.name}</p>
                          {!message.read && (
                            <span className="rounded-full bg-saffron px-2 py-0.5 text-[9px] font-bold tracking-[0.1em] text-white uppercase">
                              New
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-[11.5px] text-clay">
                          {formatDateTime(message.createdAt)}
                          {message.phone ? ` • ${message.phone}` : ""}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void toggleRead(message)}
                        disabled={busy}
                        className="inline-flex items-center gap-1.5 rounded-full border border-espresso/12 bg-cream/50 px-3 py-1.5 text-[11px] font-semibold text-clay transition-colors hover:border-espresso/30 hover:text-espresso disabled:opacity-50"
                      >
                        {busy ? (
                          <Spinner className="h-3.5 w-3.5" />
                        ) : message.read ? (
                          <Mail className="h-3.5 w-3.5" aria-hidden />
                        ) : (
                          <MailOpen className="h-3.5 w-3.5" aria-hidden />
                        )}
                        {message.read ? "Mark unread" : "Mark read"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleting(message)}
                        aria-label={`Delete message from ${message.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-espresso/12 bg-cream/50 text-clay transition-colors hover:border-maroon hover:bg-maroon hover:text-cream"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden />
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl bg-cream/55 px-4 py-4 sm:ml-[58px]">
                    <p className="text-[10px] font-bold tracking-[0.16em] text-saffron uppercase">{message.subject}</p>
                    <p className="mt-2 text-[13.5px] leading-relaxed whitespace-pre-line text-cocoa">{message.message}</p>
                  </div>

                  <div className="mt-4 flex flex-col gap-2.5 sm:ml-[58px] sm:flex-row sm:flex-wrap sm:items-center">
                    <a
                      href={`mailto:${message.email}?subject=${encodeURIComponent(`Re: ${message.subject}`)}`}
                      className="btn btn-outline btn-sm"
                    >
                      <Reply className="h-3.5 w-3.5" aria-hidden />
                      Reply to {message.email}
                    </a>
                    {message.phone && (
                      <a href={`tel:${message.phone}`} className="btn btn-outline btn-sm">
                        Call {message.phone}
                      </a>
                    )}
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
      )}

      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete this message?"
        description={
          deleting
            ? `The message from ${deleting.name} (${deleting.subject}) will be removed from your inbox. This cannot be undone.`
            : ""
        }
        confirmLabel="Delete message"
        busy={deleteBusy}
        onCancel={() => {
          if (!deleteBusy) setDeleting(null);
        }}
        onConfirm={() => void confirmDelete()}
      />
    </div>
  );
}
