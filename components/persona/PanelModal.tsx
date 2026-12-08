"use client";

import { X } from "@phosphor-icons/react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

const FOCUSABLE =
  'a[href], button:not([disabled]), input, select, textarea, iframe, [tabindex]:not([tabindex="-1"])';

/** keep in step with .modal-panel-out */
const EXIT_MS = 180;

const SIZES = {
  md: "max-w-lg",
  lg: "max-w-3xl",
  xl: "max-w-5xl",
} as const;

/** the persona root, so portalled layers keep the persona's tokens */
export function portalTarget() {
  return (
    document.querySelector<HTMLElement>("[data-persona-root]") ?? document.body
  );
}

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  size?: keyof typeof SIZES;
  /** hold a tall frame for media-led content */
  tall?: boolean;
  children: React.ReactNode;
};

/**
 * One accessible dialog for every persona: focus moves in on open and back on
 * close, Tab is trapped, Escape and the backdrop dismiss. Each persona skins
 * .pm / .pm-head / .pm-title in globals.css.
 */
export default function PanelModal({
  open,
  onClose,
  title,
  size = "lg",
  tall = false,
  children,
}: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const [closing, setClosing] = useState(false);

  const requestClose = useCallback(() => {
    if (closing) return;
    setClosing(true);
    window.setTimeout(() => {
      setClosing(false);
      onClose();
    }, EXIT_MS);
  }, [closing, onClose]);

  useEffect(() => {
    if (!open) return;
    restoreRef.current = document.activeElement as HTMLElement;
    const t = window.setTimeout(() => {
      const panel = panelRef.current;
      if (!panel) return;
      (panel.querySelector<HTMLElement>("[data-autofocus]") ?? panel).focus();
    }, 40);
    const restore = restoreRef;
    return () => {
      window.clearTimeout(t);
      restore.current?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        requestClose();
        return;
      }
      if (e.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const items = Array.from(
        panel.querySelectorAll<HTMLElement>(FOCUSABLE),
      ).filter((el) => el.offsetParent !== null);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !panel.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, requestClose]);

  if (typeof document === "undefined" || !open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-2 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div
        onClick={requestClose}
        className={`absolute inset-0 bg-[var(--backdrop)] backdrop-blur-sm ${
          closing ? "modal-backdrop-out" : "modal-backdrop-in"
        }`}
      />
      <div
        ref={panelRef}
        tabIndex={-1}
        className={`pm relative flex max-h-[92dvh] w-full ${SIZES[size]} ${
          tall ? "h-[min(92dvh,48rem)]" : ""
        } flex-col overflow-hidden outline-none ${
          closing ? "modal-panel-out" : "modal-panel-in"
        }`}
      >
        <header className="pm-head flex shrink-0 items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
          <h2 id={titleId} className="pm-title text-ink">
            {title}
          </h2>
          <button
            type="button"
            onClick={requestClose}
            aria-label={`close ${title}`}
            className="pm-btn press grid h-11 w-11 shrink-0 place-items-center rounded-md border border-line text-muted hover:border-line-strong hover:text-ink"
          >
            <X size={18} weight="bold" aria-hidden="true" />
          </button>
        </header>
        <div className="scroll-area min-h-0 flex-1">{children}</div>
      </div>
    </div>,
    portalTarget(),
  );
}
