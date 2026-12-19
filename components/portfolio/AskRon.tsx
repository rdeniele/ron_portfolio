"use client";

import { useRef, useState } from "react";
import Chat, { type ChatScope } from "@/components/handheld/Chat";
import s from "./portfolio.module.css";

export default function AskRon({ scope }: { scope: ChatScope }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [started, setStarted] = useState(false);

  return <>
    <button className={s.ask} aria-haspopup="dialog" onClick={() => {
      setStarted(true);
      dialog.current?.showModal();
    }}>Ask about Ron</button>
    <dialog ref={dialog} aria-labelledby="chat-heading" className={s.chat}
      onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
      <div>
        <header>
          <h2 id="chat-heading">Ask about Ron</h2>
          <button onClick={() => dialog.current?.close()}>Close ×</button>
        </header>
        {started && <Chat key={scope} scope={scope} />}
        <small>Powered by NVIDIA. Avoid sharing personal details.</small>
      </div>
    </dialog>
  </>;
}
