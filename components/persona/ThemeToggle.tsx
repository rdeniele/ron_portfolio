"use client";

import { Moon, Sun } from "@phosphor-icons/react";

const STORAGE_KEY = "rdp-theme";

/**
 * Which icon shows is decided in CSS from the same signals as the palette
 * (data-theme plus prefers-color-scheme), so nothing flashes on load.
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const current =
      root.getAttribute("data-theme") ??
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage can be blocked; the toggle still works for this visit */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="switch between light and dark theme"
      className={`press grid h-10 w-10 shrink-0 place-items-center rounded-md border border-line text-muted hover:border-line-strong hover:text-ink ${className}`}
    >
      <Moon size={18} className="icon-moon" aria-hidden="true" />
      <Sun size={18} className="icon-sun" aria-hidden="true" />
    </button>
  );
}
