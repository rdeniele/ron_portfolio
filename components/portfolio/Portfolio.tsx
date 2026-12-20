import { ToolGroup } from "./DeveloperInteractions";
import Image from "next/image";
import Link from "next/link";
import { homeSeo, routeSeo } from "@/lib/seo";
import Panel, { PanelLink } from "./Panel";
import { DeveloperHero, Projects, Experience, DeveloperFooter } from "./Developer";
import Certificates from "./Certificates";
import d from "./developer.module.css";
import Shell from "./Shell";
import { about, siteConfig, type Work } from "@/lib/site";
import { chapters, collection, toolNames, highlights, type Discipline } from "./collection";
import Viewer from "./Viewer";
import Reel from "./Reel";
import s from "./portfolio.module.css";

const pages = [
  { id: "video-editor", label: "Video", subject: "Videos", titles: ["georepute ai video ads", "still here - higgsfield talent contest", "airi chwan - tiktok edits", "wisker app demo ad"] },
  { id: "art", label: "Art", subject: "Designs", titles: ["VI+Cola New Beginnings", "VI+Cola poster series", "VI+Cola logo", "tambay feature posts", "copyup ai carousel"] },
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
  const verb = subject === "Software" ? "feels" : "feel";
  return <h1 className={s.hero} aria-label={`I make ${subject.toLowerCase()} that ${verb} damn good`}>
    <span>I make</span>
    <strong style={{ "--letters": subject.length } as React.CSSProperties}>{subject}</strong>
    <span>That {verb}</span><span>Damn</span>
    <span className={s.good}>Go
      <Image src="/portfolio/ron-halftone.png" width={1254} height={1254} sizes="(max-width: 900px) 30vw, 20vw" preload alt="" />od
    </span>
  </h1>;
}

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

function Introduction({ discipline }: { discipline: Discipline }) {
  return <section className={s.about}>
    <h2>
      <PanelLink id="about">
        <Image src="/portfolio/ron-halftone.png" width={1254} height={1254} sizes="(max-width: 900px) 46vw, 23vw" alt="" />
        <span>Hi, I’m <em>Ron Paragoso.</em></span>
      </PanelLink>
    </h2>
    <p>{chapters[discipline].title}</p>
    <div className={s.storyLinks}>
      <PanelLink id="about">Read my story ↗</PanelLink>
      <a href="#capabilities">My tools ↓</a>
    </div>
  </section>;
}

function HiringQuestions({ discipline }: { discipline: Discipline }) {
  const profile = discipline === "web" ? homeSeo : routeSeo[discipline === "art" ? "art" : "video"];
  return <section id="faq" className={discipline === "web" ? d.questions : s.faq} aria-labelledby="hiring-title">
    <div>
      <h2 id="hiring-title">Hiring Ron</h2>
      <p>{profile.headline}</p>
      <a href={"mailto:" + siteConfig.email}>{siteConfig.email} ↗</a>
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
  if (!discipline || discipline === "web") return <Shell current="web">
    <DeveloperHero />
    <Projects />
    <Experience />
    <section id="capabilities" className={d.stack}>
      <h2>Tech stack<span>.</span></h2>
      <div>{chapters.web.skills.map(([title, tools]) => <ToolGroup key={title} title={title}
        tools={tools.map(key => ({ key, name: toolNames[key] }))} />)}</div>
    </section>
    <Certificates field="dev" />
    <Story />
    <HiringQuestions discipline="web" />
    <DeveloperFooter />
  </Shell>;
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
    {discipline === "art" && <Certificates field="art" />}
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
