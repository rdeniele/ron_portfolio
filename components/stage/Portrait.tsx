"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { identity } from "@/lib/site";
import type { StageId } from "./config";

const LivePortrait = dynamic(() => import("./LivePortrait"), { ssr: false });

export default function Portrait({ id }: { id: StageId }) {
  const panel = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [allowsMotion, setAllowsMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const sync = () => setAllowsMotion(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (panel.current) observer.observe(panel.current);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={panel} className="stage-portrait">
      <div className="stage-view" aria-hidden="true">
        <Image src={identity.portrait} alt="" fill loading="eager" sizes="(max-width: 700px) 95vw, 48vw" />
        {allowsMotion && <LivePortrait id={id} visible={visible} />}
      </div>
      <div className="stage-view-frame" aria-hidden="true"><i /><i /><i /><i /></div>
      <figcaption className="stage-caption">Ron Deniele D. Paragoso <span>Philippines</span></figcaption>
    </figure>
  );
}
