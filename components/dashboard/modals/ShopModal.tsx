import Image from "next/image";
import { products, storeUrl } from "@/lib/shop";

export default function ShopModal() {
  return (
    <div className="px-5 py-5 sm:px-7 sm:py-6">
      <ul className="space-y-5">
        {products.map((product, i) => (
          <li
            key={product.href}
            className="grid gap-5 rounded-lg border border-line bg-sunk/40 p-4 sm:grid-cols-[180px_1fr] sm:p-5"
          >
            <div className="relative aspect-square w-full max-w-[220px] overflow-hidden rounded-md border border-line bg-sunk sm:max-w-none">
              <Image
                src={product.image}
                alt={product.imageAlt}
                fill
                sizes="(min-width: 640px) 180px, 220px"
                className="object-cover"
              />
            </div>

            <div className="flex min-w-0 flex-col">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-serif text-lead leading-snug text-ink">
                  {product.name}
                </h3>
                <p className="label text-accent-ink tabular-nums">
                  {product.price}
                </p>
              </div>
              <p className="mt-2 text-fine leading-relaxed text-muted">
                {product.tagline}
              </p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {product.includes.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-line px-2 py-0.5 text-fine text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                data-autofocus={i === 0 || undefined}
                className="label mt-4 inline-flex items-center gap-1.5 self-start rounded-md border border-accent bg-accent-soft px-3 py-2 text-ink transition-[background-color,transform] duration-150 hover:bg-accent hover:text-paper active:scale-[0.97]"
              >
                get it on gumroad
                <span aria-hidden="true">&#8599;</span>
              </a>
            </div>
          </li>
        ))}
      </ul>

      <a
        href={storeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="label mt-5 inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-2 text-ink transition-[border-color,background-color,transform] duration-150 hover:border-accent hover:bg-accent-soft active:scale-[0.97]"
      >
        visit the store
        <span aria-hidden="true">&#8599;</span>
      </a>
    </div>
  );
}
