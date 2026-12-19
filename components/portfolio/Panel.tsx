"use client";

import { useEffect, useRef, type ReactNode } from "react";
import s from "./portfolio.module.css";

export function PanelLink({ id, children }: { id: string; children: ReactNode }) {
  return <a href={`#${id}`} aria-haspopup="dialog" aria-controls={id} onClick={event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const dialog = document.getElementById(id);
    if (dialog instanceof HTMLDialogElement) {
      event.preventDefault();
      dialog.showModal();
      dialog.scrollTop = 0;
    }
  }}>{children}</a>;
}

export default function Panel({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    function syncHash() {
      if (location.hash === "#" + id) dialog.showModal();
      else dialog.close();
    }
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [id]);

  return <dialog id={id} ref={ref} className={s.story} aria-labelledby={id + "-title"}
    onClose={() => {
      if (location.hash === "#" + id) history.replaceState(history.state, "", location.pathname + location.search);
    }}
    onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
    <div>
      <header>
        <h2 id={id + "-title"}>{title}</h2>
        <button onClick={() => ref.current?.close()}>Close ×</button>
      </header>
      {children}
    </div>
  </dialog>;
}
