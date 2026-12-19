export type Product = {
  name: string;
  /** one-line pitch shown on the card */
  tagline: string;
  /** shown as written; gumroad converts currency at checkout */
  price: string;
  /** the gumroad product page, which is also its checkout */
  href: string;
  /** cover art, kept under /public so it does not depend on gumroad urls */
  image: string;
  imageAlt: string;
  /** short facts listed under the tagline */
  includes: string[];
};

export const storeUrl = "https://rparagoso.gumroad.com";

export const products: Product[] = [
  {
    name: "AI Anime Influencer Guide",
    tagline:
      "make your own consistent ai anime character and turn her into finished videos - the exact method behind airi.",
    price: "₱150",
    href: "https://rparagoso.gumroad.com/l/ai-anime-influencer-guide",
    image: "/shop/ai-anime-influencer-guide.webp",
    imageAlt:
      "Airi, an anime girl with black hair and white headphones, on the guide's cover",
    includes: [
      "18-page illustrated pdf guide",
      "14 copy-paste prompts, each with an example",
      "chatgpt, gemini, higgsfield and capcut",
      "beginner friendly",
    ],
  },
];

/**
 * shopee affiliate links: ron earns a small commission on purchases through
 * them, which the shop screen says next to the list.
 */
export const affiliates = [
  { name: "adjustable dumbbells", image: "/shop/dumbbells.png", href: "https://s.shopee.ph/1W1LJNPFys", store: "shopee" },
  { name: "workout bench", image: "/shop/bench.png", href: "https://s.shopee.ph/1gKlVk1Q7y", store: "shopee" },
];
