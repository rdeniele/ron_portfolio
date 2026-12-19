import { PanelLink } from "./Panel";
import AskRon from "./AskRon";
import Link from "next/link";
import { Bowlby_One, Yellowtail } from "next/font/google";
import type { Discipline } from "./collection";
import s from "./portfolio.module.css";

const display = Bowlby_One({ weight: "400", subsets: ["latin"], variable: "--block" });
const signature = Yellowtail({ weight: "400", subsets: ["latin"], variable: "--script" });

const links = [
  ["blog", "Blog"], ["shop", "Shop"],
] as const;

export default function Shell({ current, children }: {
  current?: Discipline | "blog" | "shop";
  children: React.ReactNode;
}) {
  const portfolio = current && current !== "blog" && current !== "shop";
  return <main id="top" className={`${display.variable} ${signature.variable} ${s.book} ${current ? "" : s.home}`}>
    <nav className={s.nav} aria-label="Portfolio">
      <Link className={s.logo} href="/" aria-label="Ron Paragoso home">Ron</Link>
      {portfolio && <a href="#work">Work</a>}
      {links.map(([id, label]) =>
        <Link key={id} href={"/" + id} aria-current={current === id ? "page" : undefined}>{label}</Link>)}
      {portfolio && <PanelLink id="about">About</PanelLink>}
      {portfolio ? <a href="#contact">Contact</a> : current ?
        <Link href="/#contact">Contact</Link> : <PanelLink id="contact">Contact</PanelLink>}
    </nav>
    {children}
    <AskRon scope={current === "web" ? "dev" : current === "video-editor" ? "video" : current === "art" ? "art" : "home"} />
  </main>;
}
