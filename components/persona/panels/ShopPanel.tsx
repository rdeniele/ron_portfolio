import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import { products, storeUrl } from "@/lib/shop";

export default function ShopPanel() {
  return (
    <div className="px-5 py-6 sm:px-7">
      <ul className="space-y-4">
        {products.map((p, i) => (
          <li key={p.href} className="grid gap-5 rounded-md border border-line bg-sunk p-4 sm:grid-cols-[180px_1fr]">
            <div className="relative aspect-square w-full max-w-[220px] overflow-hidden rounded-sm border border-line sm:max-w-none">
              <Image src={p.image} alt={p.imageAlt} fill sizes="(min-width: 640px) 180px, 220px" className="object-cover" />
            </div>
            <div className="flex min-w-0 flex-col">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lead font-semibold leading-snug text-ink">{p.name}</h3>
                <p className="label text-accent-ink tabular-nums">{p.price}</p>
              </div>
              <p className="mt-2 text-fine leading-relaxed text-muted">{p.tagline}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {p.includes.map((item) => (
                  <li key={item} className="rounded-sm border border-line px-2 py-0.5 text-fine text-muted">
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                data-autofocus={i === 0 || undefined}
                className="pm-btn press mt-4 inline-flex min-h-11 items-center gap-2 self-start rounded-md border border-accent bg-accent px-4 text-fine font-semibold text-on-accent"
              >
                get it on gumroad
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </li>
        ))}
      </ul>
      <a
        href={storeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="pm-btn press mt-4 inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-4 text-fine text-ink hover:border-accent"
      >
        visit the store
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </div>
  );
}
