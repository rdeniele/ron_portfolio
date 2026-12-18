import Link from "next/link";
import { Bowlby_One, Yellowtail } from "next/font/google";
import type { Discipline } from "./collection";
import s from "./portfolio.module.css";

const display = Bowlby_One({ weight: "400", subsets: ["latin"], variable: "--block" });
const signature = Yellowtail({ weight: "400", subsets: ["latin"], variable: "--script" });

const links = [
  ["web", "Dev"], ["video-editor", "Video"], ["art", "Art"],
  ["blog", "Blog"], ["shop", "Shop"],
] as const;

export default function Shell({ current, children }: {
  current?: Discipline | "blog" | "shop";
  children: React.ReactNode;
}) {
  const prefix = current === "blog" || current === "shop" ? "/" : "";
  return <main id="top" className={`${display.variable} ${signature.variable} ${s.book}`}>
    <nav className={s.nav} aria-label="Portfolio">
      <Link className={s.logo} href="/" aria-label="Ron Paragoso home">Ron</Link>
      <a href={prefix + "#work"}>Work</a>
      {links.map(([id, label]) =>
        <Link key={id} href={"/" + id} aria-current={current === id ? "page" : undefined}>{label}</Link>)}
      <a href={prefix + "#about"}>About</a>
      <a href={prefix + "#contact"}>Contact</a>
    </nav>
    {children}
  </main>;
}
