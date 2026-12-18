import Image from "next/image";
import Link from "next/link";
import { Bowlby_One, Yellowtail } from "next/font/google";
import { siteConfig, type Work } from "@/lib/site";
import { chapters, collection, developmentSkills, highlights, type Discipline } from "./collection";
import Viewer from "./Viewer";
import Reel from "./Reel";
import s from "./portfolio.module.css";

const display = Bowlby_One({ weight: "400", subsets: ["latin"], variable: "--block" });
const signature = Yellowtail({ weight: "400", subsets: ["latin"], variable: "--script" });

const pages = [
  { id: "web", label: "Dev", subject: "Software", titles: ["tambay", "Camel House", "wisker", "vi+cola store"] },
  { id: "video-editor", label: "Video", subject: "Videos", titles: ["georepute ai video ads", "still here - higgsfield talent contest", "airi chwan - tiktok edits", "wisker app demo ad"] },
  { id: "art", label: "Art", subject: "Designs", titles: ["vi+cola glow poster", "tambay feature posts", "copyup ai carousel", "pulse cola can label"] },
] as const;

const projectTypes: Record<string, string> = {
  tambay: "Web, mobile & desktop apps",
  "Camel House": "Web design & development",
  wisker: "AI study platform",
  betacode: "AI coding agent",
  echolite: "Android app & website",
  "foxtrot mind": "On-device AI · Android",
  "otter lane": "Mobile app",
  "vi+cola store": "E-commerce",
};

function Card({ work, href, label }: { work: Work; href?: string; label?: string }) {
  const image = work.image ?? work.images![0];
  const title = work.title.split(" - ")[0];
  return <article className={s.card}>
    {href ? <Link href={href} className={s.thumb}>
      <Image src={image} alt={work.title} fill sizes="(max-width: 900px) 95vw, 42vw" />
    </Link> : <Viewer work={work} />}
    <div className={s.caption}>
      <span>{label ?? projectTypes[work.title] ?? work.role ?? work.category}</span>
      <h3>{title}</h3>
      {href ? <Link href={href}>See more projects ↗</Link> :
        work.liveUrl ? <a href={work.liveUrl} target="_blank" rel="noreferrer">Visit site ↗</a> :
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
      <Image src="/forge/mascot.webp" width={480} height={480} preload alt="" />od
    </span>
  </h1>;
}

function About({ discipline }: { discipline?: Discipline }) {
  const chapter = chapters.find(c => c.id === discipline);
  return <section className={s.about}>
    <Image src={siteConfig.ogImage} width={400} height={400} alt="Ron Paragoso" />
    <h2>Hi, I’m <em>Ron Paragoso.</em></h2>
    <p>{chapter?.pitch ?? "I’m a full-stack developer, video editor, and designer."}</p>
    <a href="#capabilities">What I do ↓</a>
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
  const page = pages.find(p => p.id === discipline);
  const picks = page ? page.titles.map(title => ({ id: page.id, title })) :
    pages.map(p => ({id: p.id, title: p.titles[0]}));
  const skills = discipline === "web" ? developmentSkills.map(c => ({ ...c, id: "web" })) :
    chapters.filter(c => !discipline || c.id === discipline);
  return <main id="top" className={`${display.variable} ${signature.variable} ${s.book}`}>
    <nav className={s.nav} aria-label="Portfolio">
      <Link className={s.logo} href="/" aria-label="Ron Paragoso home">Ron</Link>
      <a href="#work">Work</a>
      {pages.map(p => <Link key={p.id} href={"/" + p.id} aria-current={discipline === p.id ? "page" : undefined}>{p.label}</Link>)}
      <a href="#about">About</a><a href="#contact">Contact</a>
    </nav>
    <Reel>
      <Headline subject={page?.subject ?? "Things"} />
      <div className={s.strip} aria-hidden="true">{"Work ".repeat(40)}</div>
      <div className={s.stack}>
        {picks.map(({ id, title }) => {
          const work = collection[id].find(w => w.title === title)!;
          return <Card key={title} work={work} href={discipline ? undefined : "/" + id}
            label={discipline === "web" && title !== "tambay" ? undefined : chapters.find(c => c.id === id)?.title} />;
        })}
        {discipline && <a className={s.more} href="#projects">See more projects ↓</a>}
      </div>
      <About discipline={discipline} />
    </Reel>
    <section className={s.skills} id="capabilities">
      <h2>What I do</h2>
      {skills.map(c => <article key={c.title}>
        <h3>{c.title}</h3>
        <div><p>{c.intro}</p><p>{c.tools.join(" · ")}</p>
          {!discipline && c.id !== "marketing" && <Link href={"/" + c.id}>See more projects ↗</Link>}
        </div>
      </article>)}
      {!discipline && <div className={s.email}>
        {["Audience persona", "Email newsletter"].map((title, i) =>
          <Viewer key={title} work={{ title, category: "digital marketing and content creation",
            description: "A demo email campaign based on fictional purchase history, with three personalized product recommendations.", image: i ? "/portfolio/newsletter.png" : "/portfolio/persona.png" }} />)}
      </div>}
    </section>
    {discipline && <Gallery discipline={discipline} />}
    <footer id="contact">
      <h2>Let’s talk</h2>
      <a href={"mailto:" + siteConfig.email}>{siteConfig.email}</a>
      <div className={s.actions}>
        <Link href="/blog">Blog</Link><a href={siteConfig.sameAs[0]}>LinkedIn ↗</a>
        <a href={siteConfig.sameAs[1]}>GitHub ↗</a><a href="#top">Back to top ↑</a>
      </div>
    </footer>
  </main>;
}
