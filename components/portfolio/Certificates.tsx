"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { certificates } from "@/lib/certificates";
import d from "./developer.module.css";

export default function Certificates({ field }: { field: keyof typeof certificates }) {
  const [active, setActive] = useState(0);
  const preview = (file: string) => "/certificates/" + (file === "canva.pdf" ? "canva-badge.png" : file.replace(".pdf", ".png"));
  const item = certificates[field][active];
  return <section id="certificates" className={d.certificates}>
    <div className={d.proof}>
      <h2>Certificates{field === "dev" && <span>.</span>}</h2>
      {field === "dev" && <Image key={item.file} src={preview(item.file)} width={540} height={382} alt="" sizes="32vw" />}
    </div>
    <div>
      {certificates[field].map(({ title, issuer, file, date }, index) =>
        <a key={file} href={"/certificates/" + file} target="_blank" rel="noreferrer"
          data-active={index === active} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)}>
          <Image src={preview(file)}
            alt="" width={106} height={76} />
          <span><strong>{title}</strong><small>{issuer} · {date}</small></span>
          <ArrowUpRight size={22} aria-hidden="true" />
        </a>)}
    </div>
  </section>;
}
