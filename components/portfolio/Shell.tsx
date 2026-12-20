import { PanelLink } from "./Panel";
import AskRon from "./AskRon";
import Link from "next/link";
import d from "./developer.module.css";
import { Space_Grotesk, Bowlby_One, Yellowtail } from "next/font/google";
import type { Discipline } from "./collection";
import s from "./portfolio.module.css";

const space = Space_Grotesk({ subsets: ["latin"], variable: "--space" });
const display = Bowlby_One({ weight: "400", subsets: ["latin"], variable: "--block" });
const signature = Yellowtail({ weight: "400", subsets: ["latin"], variable: "--script" });

const links = [
  ["blog", "Blog"], ["shop", "Shop"],
] as const;

export default function Shell({ current, children }: {
  current?: Discipline | "blog" | "shop";
  children: React.ReactNode;
}) {
  const dev = current === "web";
  const portfolio = current && current !== "blog" && current !== "shop";
  return <main id="top" className={`${display.variable} ${signature.variable} ${s.book} ${portfolio ? s.brand : ""} ${dev ? space.variable + " " + d.dev : ""}`}>
    <nav className={dev ? d.nav : s.nav} aria-label="Portfolio">
      {portfolio
        ? <a className={dev ? d.signature : s.logo} href="#top" aria-label="Back to top">Ron</a>
        : <Link className={s.logo} href="/dev" aria-label="Ron Paragoso home">Ron</Link>}
      {portfolio && <a href="#work">Work</a>}
      {dev && <a href="#experience">Experience</a>}
      {dev && <a href="#certificates">Certificates</a>}
      {links.filter(([id]) => !portfolio || id !== "shop").map(([id, label]) =>
        <Link key={id} href={"/" + id} aria-current={current === id ? "page" : undefined}>{label}</Link>)}
      {portfolio && <PanelLink id="about">About</PanelLink>}
      {portfolio ? <a href="#contact">Contact ↗</a> : <Link href="/dev#contact">Contact</Link>}
    </nav>
    {children}
    <AskRon scope={current === "web" ? "dev" : current === "video-editor" ? "video" : current === "art" ? "art" : "home"} />
  </main>;
}
