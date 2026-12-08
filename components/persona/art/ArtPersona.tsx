"use client";

import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { usePanels } from "@/components/persona/PanelProvider";
import { thumbOf } from "@/components/persona/media";
import { useReducedMotion } from "@/components/persona/motion";
import { disciplines, personaWorks, type PanelId } from "@/lib/personas";

const pieces = personaWorks.art;

/** red, blue, yellow: the wall's three primaries, used in turn */
const primaries = ["var(--accent)", "var(--blue)", "var(--yellow)"];

/**
 * Hang plan, so every wall is full with no empty cells for 13 pieces:
 * phone, 2 columns: the lead spans both (2 + 12 = 14 cells, 7 rows).
 * tablet, 3 x 5: the lead spans the row (3 + 12 = 15).
 * desktop, 6 x 3: lead 2 x 2, two doubles, ten singles (4 + 2 + 2 + 10 = 18).
 */
const hang = (i: number) =>
  i === 0
    ? "col-span-2 md:col-span-3 lg:col-span-2 lg:row-span-2"
    : i === 1
      ? "lg:row-span-2"
      : i === 2
        ? "lg:col-span-2"
        : "";

const links: PanelId[] = ["about", "skills", "career", "services", "blog", "shop"];

function Shape({ i, className = "" }: { i: number; className?: string }) {
  const k = i % 3;
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 ${className} ${k === 0 ? "rounded-full" : ""}`}
      style={{
        background: primaries[k],
        clipPath: k === 2 ? "polygon(50% 0, 100% 100%, 0 100%)" : undefined,
      }}
    />
  );
}

export default function ArtPersona() {
  const { openPanel, name } = usePanels();
  const reduced = useReducedMotion();

  /** the intro shapes trail the pointer, each at its own depth */
  const drift = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    el.style.setProperty("--px", ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
    el.style.setProperty("--py", ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
  };

  return (
    <div onPointerMove={drift} className="flex min-h-dvh flex-col md:h-full md:min-h-0">
      <header className="flex flex-wrap items-center justify-between gap-3 px-4 pt-4 md:px-8 md:pt-5">
        <Link href="/art" className="font-serif text-lead font-extrabold tracking-[-0.02em] text-ink">
          ron paragoso
        </Link>
        <nav aria-label="disciplines">
          <ul className="flex gap-1.5">
            {disciplines.map((d) => (
              <li key={d.id}>
                <Link
                  href={d.path}
                  aria-current={d.id === "art" ? "page" : undefined}
                  className={`press flex min-h-10 items-center rounded-full border-2 px-4 text-fine font-medium ${
                    d.id === "art"
                      ? "border-ink bg-ink text-paper"
                      : "border-transparent text-muted hover:border-ink hover:text-ink"
                  }`}
                >
                  {d.nav}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="grid flex-1 gap-6 p-4 md:min-h-0 md:grid-cols-12 md:gap-8 md:p-8 md:pt-6">
        <section aria-labelledby="art-intro" className="flex min-h-0 flex-col md:col-span-5 lg:col-span-4">
          <div className="flex items-end gap-2" aria-hidden="true">
            {[
              ["h-7 w-7", "14px"],
              ["h-7 w-7", "-22px"],
              ["h-8 w-8", "30px"],
            ].map(([size, d], i) => (
              <span key={i} className="a-drift inline-flex" style={{ "--d": d } as React.CSSProperties}>
                <Shape i={i} className={size} />
              </span>
            ))}
          </div>
          <h1
            id="art-intro"
            className="mt-5 font-serif text-[clamp(2.25rem,min(4.4vh,3.6vw)+1rem,4.25rem)] leading-[0.95] font-extrabold tracking-[-0.045em] text-ink"
          >
            graphics &amp; digital art.
          </h1>
          <p className="mt-5 max-w-[38ch] text-body leading-relaxed text-muted">
            Brand graphics, carousels, launch posts, and AI character work for real brands and my own products.
          </p>
          <button
            type="button"
            onClick={() => openPanel("contact")}
            className="press mt-6 inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-ink px-6 text-fine font-semibold text-paper hover:bg-accent hover:text-on-accent"
          >
            get in touch
            <ArrowRight size={16} aria-hidden="true" />
          </button>

          <ul className="mt-8 grid grid-cols-2 gap-x-6 border-t-2 border-ink pt-4 md:mt-auto">
            {links.map((p, i) => (
              <li key={p}>
                <button
                  type="button"
                  onClick={() => openPanel(p)}
                  className="group flex min-h-11 w-full items-center gap-3 text-left text-body font-medium text-ink"
                >
                  <Shape i={i} className="h-2.5 w-2.5 transition-transform duration-200 group-hover:scale-150" />
                  <span className="underline-offset-4 group-hover:underline">{name(p)}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="wall" className="flex min-h-0 flex-col gap-3 md:col-span-7 lg:col-span-8">
          <div className="flex items-baseline justify-between gap-3">
            <h2 id="wall" className="font-serif text-body font-bold text-ink">
              the wall, {pieces.length} pieces
            </h2>
            <button
              type="button"
              onClick={() => openPanel("works")}
              className="press inline-flex min-h-10 items-center gap-1.5 rounded-full border-2 border-ink px-4 text-fine font-medium text-ink hover:bg-ink hover:text-paper"
            >
              view collection
              <ArrowUpRight size={14} aria-hidden="true" />
            </button>
          </div>
          <ul className="grid min-h-0 flex-1 auto-rows-[9.5rem] grid-cols-2 gap-3 [grid-auto-flow:dense] md:auto-rows-auto md:grid-cols-3 md:grid-rows-5 lg:grid-cols-6 lg:grid-rows-3">
            {pieces.map((work, i) => {
              const src = thumbOf(work);
              return (
                <li
                  key={work.title}
                  className={`a-hang min-h-0 ${hang(i)}`}
                  style={{ "--i": i } as React.CSSProperties}
                >
                  <button
                    type="button"
                    onClick={() => openPanel("works", { work: work.title })}
                    aria-label={`${work.title}, open`}
                    className="a-frame flex h-full w-full flex-col p-1.5"
                    style={{ "--hang": primaries[i % 3] } as React.CSSProperties}
                  >
                    <span className="relative block min-h-0 w-full flex-1 overflow-hidden bg-sunk">
                      {src && (
                        <Image
                          src={src}
                          alt=""
                          fill
                          sizes={i === 0 ? "(max-width: 768px) 92vw, 30vw" : "(max-width: 768px) 46vw, 15vw"}
                          className="a-zoom object-cover"
                          priority={i < 3}
                        />
                      )}
                    </span>
                    <span className="block truncate px-0.5 pt-1.5 text-left text-micro font-medium text-ink">
                      {work.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </main>
    </div>
  );
}
