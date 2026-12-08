import Image from "next/image";
import { about, identity } from "@/lib/site";
import type { PersonaId } from "@/lib/personas";

export default function AboutPanel({ persona }: { persona: PersonaId }) {
  return (
    <div className="px-5 py-6 sm:px-7">
      <div className="flex items-start gap-5">
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-md border border-line bg-sunk">
          <Image
            src={identity.portrait}
            alt="portrait of ron deniele d. paragoso"
            fill
            sizes="96px"
            className={`object-cover object-top ${persona === "game" ? "pixelated" : ""}`}
          />
        </div>
        <div className="min-w-0">
          <p className="font-serif text-title capitalize leading-tight text-ink">
            {identity.name}
          </p>
          <p className="mt-2 text-fine text-muted">{identity.roles.join(", ")}</p>
        </div>
      </div>

      <p className="mt-6 text-lead leading-snug text-ink">{about.lede}</p>

      <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {about.sections.map((section) => (
          <div key={section.label}>
            <dt className="label text-accent-ink">{section.label}</dt>
            <dd className="mt-1.5 text-fine leading-relaxed text-muted">{section.body}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
