import type { Metadata } from "next";
import Image from "next/image";
import Shell from "@/components/portfolio/Shell";
import s from "@/components/portfolio/portfolio.module.css";
import { affiliates, products, storeUrl } from "@/lib/shop";

export const metadata: Metadata = {
  title: "Shop",
  description: "Illustrated guides by Ron Paragoso and the gear he uses.",
  alternates: { canonical: "/shop" },
  openGraph: { title: "Ron Paragoso | Shop", url: "/shop", images: [products[0].image] },
};

export default function ShopPage() {
  return <Shell current="shop">
    <section className={s.gallery}>
      <h1>Shop</h1>
      {products.map(product => <article key={product.href} className={s.product}>
        <Image src={product.image} alt={product.imageAlt} width={800} height={800}
          sizes="(max-width:650px) 85vw, 40vw" />
        <div>
          <h2>{product.name}</h2>
          <p>{product.tagline}</p>
          <ul>{product.includes.map(item => <li key={item}>{item}</li>)}</ul>
          <a href={product.href} target="_blank" rel="noopener noreferrer">Buy on Gumroad · {product.price} ↗</a>
        </div>
      </article>)}
      <div className={s.actions}><a href={storeUrl}>Visit my Gumroad store ↗</a></div>
    </section>
    <section className={s.skills}>
      <h2>Gear I use</h2>
      <p>I may earn a commission when you buy through these Shopee links.</p>
      <div className={s.gear}>
        {affiliates.map(item => <a key={item.href} href={item.href} rel="sponsored noopener noreferrer"
          target="_blank">
          <Image src={item.image} width={1536} height={1024} alt="" sizes="(max-width:650px) 86vw, (max-width:1300px) 43vw, 568px" />
          <span>{item.name} ↗</span>
        </a>)}
      </div>
      <small>AI-generated previews. See Shopee for actual product photos and specifications.</small>
    </section>
  </Shell>;
}
