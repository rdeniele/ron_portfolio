import Image from "next/image";
import Link from "next/link";
import { homeSeo, routeSeo } from "@/lib/seo";
import Panel, { PanelLink } from "./Panel";
import { Code, FilmSlate, Palette, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import ArcadeLink from "../handheld/ArcadeLink";
import { handheldFonts } from "@/lib/fonts";
import Shell from "./Shell";
import { about, experience, siteConfig, type Work } from "@/lib/site";
import { chapters, collection, toolNames, highlights, type Discipline } from "./collection";
import Viewer from "./Viewer";
import Reel from "./Reel";
import s from "./portfolio.module.css";

const pages = [
  { id: "web", label: "Dev", subject: "Software", titles: ["tambay", "Camel House", "wisker", "vi+cola store"] },
  { id: "video-editor", label: "Video", subject: "Videos", titles: ["georepute ai video ads", "still here - higgsfield talent contest", "airi chwan - tiktok edits", "wisker app demo ad"] },
  { id: "art", label: "Art", subject: "Designs", titles: ["VI+Cola New Beginnings", "VI+Cola poster series", "VI+Cola logo", "tambay feature posts", "copyup ai carousel", "pulse cola can label"] },
] as const;

const projectTypes: Record<string, string> = {
  tambay: "Full-stack · web, mobile & desktop apps",
  "Camel House": "Web design & development",
  wisker: "AI study platform",
  betacode: "Full-stack · AI coding agent",
  echolite: "Android app & website",
  "foxtrot mind": "On-device AI · Android",
  "otter lane": "Full-stack · mobile app",
  "vi+cola store": "E-commerce",
};

function Card({ work, label }: { work: Work; label?: string }) {
  const title = work.title.split(" - ")[0];
  const style = work.title === "VI+Cola New Beginnings" ? s.poster : work.title === "VI+Cola logo" ? s.wordmark : "";
  return <article className={style ? `${s.card} ${style}` : s.card}>
    {work.title === "VI+Cola poster series" ? <div className={s.posterSet}>
      {work.images?.map((src, i) => <Viewer key={src} work={work} start={i} />)}
    </div> : <Viewer work={work} />}
    <div className={s.caption}>
      <span>{label ?? projectTypes[work.title] ?? work.role ?? work.category}</span>
      <h3>{title}</h3>
      {work.liveUrl ? <a href={work.liveUrl} target="_blank" rel="noreferrer">Visit site ↗</a> :
        work.links?.length ? <a href={work.links[0].href} target="_blank" rel="noreferrer">{work.category === "video editing" ? "Watch video" : work.links[0].label} ↗</a> :
        work.images && <small>{work.images.length} images</small>}
    </div>
  </article>;
}

function Headline({ subject }: { subject: string }) {
  const verb = subject === "Software" ? "looks" : "look";
  return <h1 className={s.hero} aria-label={`I make ${subject.toLowerCase()} that ${verb} damn good`}>
    <span>I make</span>
    <strong style={{ "--letters": subject.length } as React.CSSProperties}>{subject}</strong>
    <span>That {verb}</span><span>Damn</span>
    <span className={s.good}>Go
      <Image src="/portfolio/ron-badge.webp" width={1254} height={1254} sizes="(max-width: 900px) 30vw, 20vw" preload alt="" />od
    </span>
  </h1>;
}

const services = [
  { id: "web", label: "Development", Icon: Code },
  { id: "video-editor", label: "Video editing", Icon: FilmSlate },
  { id: "art", label: "Art & design", Icon: Palette },
] as const;

function Story() {
  return <Panel id="about" title="Hi, I’m Ron.">
    <p>{about.lede}</p>
    {about.sections.map(({ label, body }) => <p key={label}>{body}</p>)}
  </Panel>;
}

function Logos({ tools }: { tools: readonly (keyof typeof toolNames)[] }) {
  return <ul className={s.logos}>
    {tools.map(tool => <li key={tool} title={toolNames[tool]}>
      <Image src={`/portfolio/tools/${tool}.png`} width={72} height={72} unoptimized alt={toolNames[tool]} />
    </li>)}
  </ul>;
}

function Home() {
  return <Shell>
    <div className={s.landing}>
      <h1>
        <PanelLink id="about">
          <Image src="/portfolio/ron-badge.webp" width={1254} height={1254} sizes="20vw" preload alt="" />
          <span>Hi, I’m <em>Ron.</em></span>
        </PanelLink>
      </h1>
      <p>I offer three services</p>
      <nav className={s.services} aria-label="Choose a service">
        {services.map(({ id, label, Icon }) => <Link key={id} href={"/" + id}>
          <Icon weight="bold" aria-hidden="true" />
          {label}
          <ArrowUpRight weight="bold" aria-hidden="true" />
        </Link>)}
      </nav>
      <nav className={s.profileLinks} aria-label="About Ron">
        <PanelLink id="about">My story</PanelLink>
        <PanelLink id="capabilities">My tools</PanelLink>
        <PanelLink id="experience">Work experience</PanelLink>
      </nav>
    </div>
    <ArcadeLink fonts={handheldFonts} />
    <Story />
    <Panel id="capabilities" title="My tools">
      {services.map(({ id }) => <section className={s.toolGroup} key={id}>
        <h3>{chapters[id].title}</h3>
        <Logos tools={chapters[id].skills.flatMap(([, tools]) => [...tools])} />
      </section>)}
    </Panel>
    <Panel id="experience" title="Work experience">
      {experience.map(job => <section className={s.job} key={job.company}>
        <h3>{job.company}</h3>
        {job.roles.map(role => <details key={role.period}>
          <summary><strong>{role.title}</strong><small>{role.period} · {job.location}</small></summary>
          <ul>{role.bullets.map(line => <li key={line}>{line}</li>)}</ul>
        </details>)}
      </section>)}
    </Panel>
    <Panel id="contact" title="Let’s talk">
      <div className={s.contactLinks}>
        <a href={"mailto:" + siteConfig.email}>{siteConfig.email}</a>
        <a href={siteConfig.sameAs[0]}>LinkedIn ↗</a>
        <a href={siteConfig.sameAs[1]}>GitHub ↗</a>
      </div>
      <HiringQuestions />
    </Panel>
  </Shell>;
}

function Introduction({ discipline }: { discipline: Discipline }) {
  return <section className={s.about}>
    <h2>
      <PanelLink id="about">
        <Image src={siteConfig.ogImage} width={400} height={400} alt="" />
        <span>Hi, I’m <em>Ron Paragoso.</em></span>
      </PanelLink>
    </h2>
    <p>{chapters[discipline].title}</p>
    <nav aria-labelledby="other-services" className={s.switcher}>
      <span id="other-services">Other services</span>
      {services.filter(service => service.id !== discipline).map(({ id, label }) =>
        <Link key={id} href={"/" + id}>{label} ↗</Link>)}
    </nav>
    <div className={s.storyLinks}>
      <PanelLink id="about">Read my story ↗</PanelLink>
      <a href="#capabilities">My tools ↓</a>
    </div>
  </section>;
}

function HiringQuestions({ discipline }: { discipline?: Discipline }) {
  const profile = !discipline ? homeSeo : routeSeo[discipline === "web" ? "dev" : discipline === "art" ? "art" : "video"];
  return <section id="faq" className={s.faq} aria-labelledby="hiring-title">
    <div>
      <h2 id="hiring-title">Hiring Ron</h2>
      <p>{profile.headline}</p>
      {discipline && <a href={"mailto:" + siteConfig.email}>{siteConfig.email} ↗</a>}
    </div>
    <div>
      {profile.faq.map(({ q, a }) => <details key={q}>
        <summary>{q}</summary>
        <p>{a}</p>
      </details>)}
      {discipline === "web" && <nav aria-label="Related work">
        <Link href="/blog/how-i-built-tambay">Building Tambay ↗</Link>
        <Link href="/blog/how-i-made-wisker">Building Wisker ↗</Link>
      </nav>}
    </div>
  </section>;
}

function Gallery({ discipline }: { discipline: Discipline }) {
  const projects = collection[discipline];
  const cases = discipline === "art" ? [] : highlights[discipline];
  return <section className={s.gallery} id="projects">
    <h2>{discipline === "web" ? "All projects" : `All ${pages.find(p => p.id === discipline)?.label} work`}</h2>
    <div className={s.grid}>
      {projects.map(work => {
        const study = cases.find(([name]) => name === work.title);
        const detail = study ? { ...work, description: study.slice(2,6).join(" ") } : work;
        return <Card key={work.title} work={detail} />;
      })}
    </div>
  </section>;
}

export default function Portfolio({ discipline }: { discipline?: Discipline }) {
  if (!discipline) return <Home />;
  const page = pages.find(p => p.id === discipline)!;
  const chapter = chapters[discipline];
  return <Shell current={discipline}>
    <Reel>
      <Headline subject={page.subject} />
      <div className={s.strip} aria-hidden="true">{"Work ".repeat(40)}</div>
      <div className={s.stack}>
        {page.titles.map(title => {
          const work = collection[discipline].find(w => w.title === title)!;
          return <Card key={title} work={work} label={projectTypes[title] ?? chapter.title} />;
        })}
        <a className={s.more} href="#projects">See more projects ↓</a>
      </div>
      <Introduction discipline={discipline} />
    </Reel>
    <Story />
    <section className={s.skills} id="capabilities">
      <h2>My tools</h2>
      {chapter.skills.map(([title, tools]) => <article key={title}>
        <h3>{title}</h3>
        <Logos tools={tools} />
      </article>)}
    </section>
    <Gallery discipline={discipline} />
    <HiringQuestions discipline={discipline} />
    <footer id="contact">
      <h2>Let’s talk</h2>
      <a href={"mailto:" + siteConfig.email}>{siteConfig.email}</a>
      <div className={s.actions}>
        <Link href="/blog">Blog</Link><Link href="/shop">Shop</Link><a href={siteConfig.sameAs[0]}>LinkedIn ↗</a>
        <a href={siteConfig.sameAs[1]}>GitHub ↗</a><a href="#top">Back to top ↑</a>
      </div>
    </footer>
  </Shell>;
}
