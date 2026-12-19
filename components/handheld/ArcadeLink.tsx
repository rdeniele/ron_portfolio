"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { GameController } from "@phosphor-icons/react/dist/ssr";
import s from "./arcade.module.css";

const Arcade = dynamic(() => import("./Arcade"), { loading: () => <p>Loading games…</p> });

export default function ArcadeLink({ fonts }: { fonts: string }) {
  const modal = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return <>
    <button className={s.link} aria-haspopup="dialog" onClick={() => {
      setOpen(true);
      modal.current?.showModal();
    }}>
      <GameController size={21} weight="bold" aria-hidden="true" />
      Bored? Want to play a game?
    </button>
    <dialog ref={modal} className={fonts + " " + s.modal} aria-label="Ron’s pocket arcade"
      onClose={() => setOpen(false)}
      onClick={event => { if (event.target === modal.current) modal.current.close(); }}>
      <button className={s.close} onClick={() => modal.current?.close()}>Close ×</button>
      {open && <Arcade />}
    </dialog>
  </>;
}
