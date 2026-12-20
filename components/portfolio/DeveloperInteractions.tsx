"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Check, Copy } from "@phosphor-icons/react";
import d from "./developer.module.css";
import s from "./portfolio.module.css";

export function ToolGroup({ title, tools }: { title: string; tools: {key: string; name: string}[] }) {
  const [selected, select] = useState("");
  const [hovered, hover] = useState("");
  return <article>
    <h3>{title} <span key={hovered || selected}>{hovered || selected}</span></h3>
    <ul className={s.logos} onMouseLeave={() => hover("")}>
      {tools.map(({key, name}) => <li key={key}>
        <button type="button" aria-pressed={selected === name}
          onMouseEnter={() => hover(name)} onMouseLeave={() => hover("")}
          onFocus={() => hover(name)} onBlur={() => hover("")}
          onClick={() => { hover(""); select(selected === name ? "" : name); }}>
          <Image src={`/portfolio/tools/${key}.png`} width={72} height={72} unoptimized alt={name} />
        </button>
      </li>)}
    </ul>
  </article>;
}

export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 2300);
    return () => clearTimeout(timer);
  }, [message]);
  return <button className={d.copy} type="button" onClick={async () => {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Copied");
    } catch {
      setMessage("Select the email to copy it");
    }
  }}>
    {message === "Copied" ? <Check /> : <Copy />}
    <span aria-live="polite">{message || "Copy email"}</span>
  </button>;
}
