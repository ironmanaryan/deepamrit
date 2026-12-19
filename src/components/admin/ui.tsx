"use client";

import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AlertTriangle, Loader2, X } from "lucide-react";
import type { OrderStatus } from "@/lib/types";
import { ORDER_STATUS_LABELS } from "@/lib/types";

export function Spinner({ className = "h-4 w-4" }: { className?: string }) {
  return <Loader2 className={`animate-spin ${className}`} aria-hidden />;
}

export function useLockBody(open: boolean) {
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);
}

export function useEscape(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const handler = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);
}

/* ------------------------------------------------------------------ */
/* Drawer                                                              */
/* ------------------------------------------------------------------ */

type SideDrawerProps = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  labelledBy?: string;
  widthClass?: string;
};

export function SideDrawer({ open, onClose, children, labelledBy, widthClass = "sm:max-w-[600px]" }: SideDrawerProps) {
  const reduce = useReducedMotion();
  useLockBody(open);
  useEscape(open, onClose);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100]">
          <motion.button
            type="button"
            aria-label="Close panel"
            onClick={onClose}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 h-full w-full cursor-default bg-espresso/45 backdrop-blur-[3px]"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            initial={reduce ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ type: "spring", damping: 34, stiffness: 330, mass: 0.9 }}
            className={`absolute top-0 right-0 flex h-full w-full flex-col bg-cream shadow-[-24px_0_70px_-30px_rgba(43,23,14,0.5)] ${widthClass}`}
          >
            {children}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* Center modal / confirm dialog                                       */
/* ------------------------------------------------------------------ */

type CenterModalProps = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  labelledBy?: string;
  className?: string;
};

export function CenterModal({ open, onClose, children, labelledBy, className = "max-w-md" }: CenterModalProps) {
  const reduce = useReducedMotion();
  useLockBody(open);
  useEscape(open, onClose);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <motion.button
            type="button"
            aria-label="Close dialog"
            onClick={onClose}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 h-full w-full cursor-default bg-espresso/50 backdrop-blur-[3px]"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            initial={reduce ? false : { opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className={`relative w-full rounded-[1.75rem] border border-espresso/8 bg-cream p-6 shadow-soft ${className}`}
          >
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

type ConfirmDialogProps = {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Delete",
  busy = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <CenterModal open={open} onClose={busy ? () => undefined : onCancel} labelledBy="confirm-title">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-maroon/10 text-maroon">
        <AlertTriangle className="h-5 w-5" aria-hidden />
      </div>
      <h2 id="confirm-title" className="mt-5 font-display text-[1.8rem] leading-tight font-semibold text-espresso">
        {title}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-clay">{description}</p>
      <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
        <button type="button" onClick={onCancel} disabled={busy} className="btn btn-outline btn-sm">
          Cancel
        </button>
        <button
          type="button"
          onClick={onConfirm}
          disabled={busy}
          className="btn btn-sm !bg-maroon !text-cream hover:!bg-[#4a1913]"
        >
          {busy ? (
            <>
              <Spinner /> Deleting…
            </>
          ) : (
            confirmLabel
          )}
        </button>
      </div>
    </CenterModal>
  );
}

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

const STATUS_STYLES: Record<OrderStatus, string> = {
  new: "border-saffron/25 bg-saffron/12 text-saffron",
  confirmed: "border-gold/30 bg-gold/15 text-[#83601f]",
  packed: "border-gold/35 bg-butter/50 text-espresso",
  shipped: "border-leaf/25 bg-leaf/10 text-leaf",
  delivered: "border-leaf bg-leaf text-white",
  cancelled: "border-maroon/20 bg-maroon/8 text-maroon",
};

export function StatusPill({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] uppercase whitespace-nowrap ${STATUS_STYLES[status] ?? STATUS_STYLES.new}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {ORDER_STATUS_LABELS[status] ?? status}
    </span>
  );
}

type AdminSwitchProps = {
  checked: boolean;
  onChange: () => void;
  disabled?: boolean;
  label: string;
};

export function AdminSwitch({ checked, onChange, disabled, label }: AdminSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      disabled={disabled}
      className={`relative inline-flex h-[22px] w-[40px] shrink-0 items-center rounded-full transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${
        checked ? "bg-leaf" : "bg-espresso/15"
      }`}
    >
      <span
        className={`inline-block h-[16px] w-[16px] transform rounded-full bg-white shadow-sm transition-transform duration-300 ${
          checked ? "translate-x-[21px]" : "translate-x-[3px]"
        }`}
      />
    </button>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-[1.5rem] border border-espresso/8 bg-ivory shadow-[0_12px_35px_-28px_rgba(43,23,14,0.35)] ${className}`}>
      {children}
    </div>
  );
}

export function AdminEmpty({
  icon,
  title,
  text,
  action,
}: {
  icon: ReactNode;
  title: string;
  text: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sand text-saffron">{icon}</div>
      <h3 className="mt-4 font-display text-[1.7rem] leading-tight font-semibold text-espresso">{title}</h3>
      <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-clay">{text}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

/** Panel header used inside admin sections. */
export function PanelHeader({
  eyebrow,
  title,
  text,
  actions,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && <p className="text-[10px] font-bold tracking-[0.22em] text-saffron uppercase">{eyebrow}</p>}
        <h2 className="mt-1.5 font-display text-[2.1rem] leading-none font-semibold text-espresso sm:text-[2.5rem]">
          {title}
        </h2>
        {text && <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-clay">{text}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function CloseButton({ onClick, label = "Close" }: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-espresso/12 bg-ivory text-espresso transition-colors hover:bg-espresso hover:text-cream"
    >
      <X className="h-[18px] w-[18px]" aria-hidden />
    </button>
  );
}
