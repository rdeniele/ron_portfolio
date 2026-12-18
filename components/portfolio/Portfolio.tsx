import Image from "next/image";
import Link from "next/link";
import { Bodoni_Moda } from "next/font/google";
import { siteConfig, type Work } from "@/lib/site";
import { chapters, collection, highlights, type Discipline } from "./collection";
import Viewer from "./Viewer";
import s from "./portfolio.module.css";

const display = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], variable: "--bodoni" });
const stats = [
  ["40+", "projects across web, video, and design"],
  ["15+", "responsive client websites built from Figma and Canva designs"],
  ["336", "signups in three days for Tambay, a community app I designed and built"],
  ["50%", "less manual reporting after I set up Analytics and Tag Manager"],
];

function Cover({ discipline }: { discipline?: Discipline }) {
  const chapter = chapters.find(c => c.id === discipline);
  return <header className={s.dark} id="top">
    <div className={s.cover}>
      <div className={s.label}>{chapter?.role ?? "Multimedia virtual assistant"} · Portfolio&nbsp;2026</div>
      <div className={s.name}>
        <h1>Ron <em>Paragoso</em></h1>
        <p>{chapter?.pitch ?? <>I build the <em>website</em>, edit the <em>video</em>,<br /> and design the <em>post</em>.</>}</p>
      </div>
      <div className={s.portrait}>
        <div className={s.arch}>
          <Image src="/portfolio/ron.jpeg" fill preload sizes="(max-width: 650px) 85vw, 640px" alt="Ron Paragoso" />
        </div>
        <a href={discipline ? "#projects" : "#work"} className={s.seal}>
          {discipline ? <>View<br />projects<br />↓</> : <>Web<br />· Video ·<br />Design</>}
        </a>
      </div>
    </div>
  </header>;
}

function Metrics({ items }: { items: string[][] }) {
  return <div className={s.metrics}>{items.map(([value, text]) =>
    <div key={value}><strong>{value}</strong>{text}</div>)}</div>;
}

function Intro() {
  return <>
    <section className={s.split} id="about">
      <div>
        <p className={s.label}>Introduction</p>
        <h2>Code, cuts, <em>and canvas</em></h2>
        <p className={s.lead}>I started out writing finance and HR systems as a computer science intern. Today I work where web, video, and design meet.</p>
        <p>When a landing page goes live, the ad that sends people to it needs editing, and the carousel that explains the product needs designing. I like taking on all three so they look and sound like the same brand.</p>
        <p>I hold a BS in Computer Science and use tools like Claude, ElevenLabs, and Higgsfield in my work.</p>
      </div>
      <Metrics items={stats} />
    </section>
    <section className={s.section} id="work">
      <p className={s.label}>Skills at a glance</p>
      <h2>Four skills, <em>one brand voice</em></h2>
      <div className={s.skills}>{chapters.map((c, i) =>
        <a key={c.id} href={"#" + c.id}>
          <span className={s.label}>0{i + 1}</span>
          <h3>{c.title}</h3><p>{c.formats}</p>
          <span className={s.label}>View work ↓</span>
        </a>)}</div>
    </section>
  </>;
}

function Feature({ project, data }: { project: Work; data: string[] }) {
  const [, title, goal, role, challenge, outcome, metric, result] = data;
  const video = project.category === "video editing";
  return <article className={s.feature}>
    <div>
      <a className={s.media} href={project.liveUrl ?? project.links?.[0].href} target="_blank" rel="noreferrer">
        <Image src={project.image!} alt={title} fill sizes="(max-width: 800px) 92vw, 650px" />
      </a>
      <div className={s.actions}>
        {video ? project.links?.map((link, i) =>
          <a key={link.href} href={link.href} target="_blank" rel="noreferrer">Watch ad {i + 1} ▸</a>)
          : <a href={project.liveUrl} target="_blank" rel="noreferrer">Visit site ↗</a>}
      </div>
    </div>
    <div>
      <p className={s.label}>Project highlight</p><h2>{title}</h2>
      <dl>{[goal, role, challenge, outcome].map((text, i) =>
        <div key={text}><dt className={s.label}>{["Goal", "My role", "Challenge", "Outcome"][i]}</dt><dd>{text}</dd></div>)}</dl>
      {metric && <div className={s.result}><strong>{metric}</strong>{result}</div>}
    </div>
  </article>;
}

function ArtSeries({ work, children }: { work: Work; children: React.ReactNode }) {
  return <article className={s.series}>
    <p className={s.label}>{work.title}</p><h2>{children}</h2>
    <p>{work.description}</p>
    <div>{work.images?.map((src, i) => <Viewer key={src} work={work} start={i} />)}</div>
  </article>;
}

function Projects({ id, full }: { id: Discipline; full: boolean }) {
  const all = collection[id];
  const find = (name: string) => all.find(w => w.title === name)!;
  const features = id === "art" ? [] : highlights[id];
  const airi = find("airi chwan - tiktok edits");
  const others = all.filter(w => !features.some(([name]) => w.title === name)
    && w !== airi && !["copyup ai carousel", "tambay feature posts"].includes(w.title));
  return <div className={s.section} id={full ? "projects" : undefined}>
    {features.map(data => <Feature key={data[0]} project={find(data[0])} data={data} />)}
    {id === "video-editor" && <article className={s.airi}>
      <p className={s.label}>AI virtual creator · TikTok</p><h2>Airi, <em>an AI anime creator</em></h2>
      <p>I generate Airi’s scenes and edit them into short skits, motivational videos, and product reviews. Her headphones, hoodie, and cat Momo help viewers recognize her across clips.</p>
      <div>{airi.links?.map((link, i) => <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
        <Image src={`/portfolio/airi${i}.jpeg`} width={360} height={640} alt="" />{link.label} ▸
      </a>)}</div>
    </article>}
    {id === "art" && <>
      <ArtSeries work={find("copyup ai carousel")}>Show up, <em>earn trust</em></ArtSeries>
      <ArtSeries work={find("tambay feature posts")}>One post <em>per feature</em></ArtSeries>
    </>}
    {full ? <>
      <p className={s.label}>Project collection</p>
      <h2>{id === "web" ? <>Websites <em>& apps</em></> : id === "art" ? <>Posters <em>& brand graphics</em></> : <>Ads, demos <em>& short-form</em></>}</h2>
      <div className={s.grid}>{others.map(w =>
        <article key={w.title}>
          <Viewer work={w} />
          <h3>{w.title}</h3>
          <div className={s.actions}>
            {w.liveUrl ? <a href={w.liveUrl} target="_blank" rel="noreferrer">Visit site ↗</a>
              : w.links?.map(link => <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} ▸</a>)}
          </div>
        </article>)}</div>
    </> : <Link className={s.more} href={"/" + id} aria-label={`See more projects in ${id}`}>See more projects ↗</Link>}
  </div>;
}

function Marketing() {
  return <div className={s.section}>
    <p className={s.label}>Results · The Rise Collective</p>
    <h2>Tracking that <em>pays for itself</em></h2>
    <Metrics items={[
      ["100%", "of key user events tracked with Google Analytics and Tag Manager"],
      ["50%", "less time spent on manual reports after I built dashboards"],
      ["20%", "improvement in conversion metrics after fixing drop-off points"],
      ["30%+", "faster load times across more than ten sites"],
    ]} />
    <article className={s.email}>
      <div><p className={s.label}>Email marketing sample</p><h2>From persona <em>to picks</em></h2>
        <p>For this demo campaign, I built a customer persona from fictional purchase history and designed an email recommending add-ons for the three products she buys most.</p>
        <p>The mobile layout pairs each recommendation with a clear price and one discount code valid for 48 hours.</p>
      </div>
      {["Audience persona", "Email newsletter"].map((title, i) =>
        <figure key={title}><Viewer work={{ title, category: "digital marketing and content creation",
          description: "Sample campaign using fictional customer data.", image: i ? "/portfolio/newsletter.png" : "/portfolio/persona.png" }} />
          <figcaption>{title}</figcaption></figure>)}
    </article>
  </div>;
}

export default function Portfolio({ discipline }: { discipline?: Discipline }) {
  return <main className={`${display.variable} ${s.book}`}>
    <Cover discipline={discipline} />
    <nav className={s.nav} aria-label="Portfolio">
      <Link href="/">Ron Paragoso</Link>
      {chapters.map(c => <Link key={c.id} href={c.id === "marketing" ? "/#marketing" : "/" + c.id}
        aria-current={discipline === c.id ? "page" : undefined}>{c.id === "video-editor" ? "Video" : c.id}</Link>)}
      <a href="#contact">Contact</a>
    </nav>
    {!discipline && <Intro />}
    {chapters.map((c, i) => discipline && discipline !== c.id ? null :
      <section id={c.id} key={c.id}>
        <div className={s.dark}><div className={s.split}>
          <div><span className={s.number}>0{i + 1}</span><h2>{c.title}</h2></div>
          <div><p>{c.intro}</p><p className={s.label}>Platforms & formats</p><p>{c.formats}</p>
            <p className={s.label}>Tools</p><ul>{c.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
          </div>
        </div></div>
        {c.id === "marketing" ? <Marketing /> : <Projects id={c.id} full={!!discipline} />}
      </section>)}
    <footer className={s.dark} id="contact">
      <p className={s.label}>Ron Paragoso · Multimedia virtual assistant</p>
      <h2>Thank <em>you</em></h2>
      <p className={s.lead}>Let’s build the website, edit the video, and design the post together.</p>
      <a href={"mailto:" + siteConfig.email}>{siteConfig.email}</a>
      <div className={s.actions}><Link href="/">Portfolio</Link><Link href="/blog">Blog</Link>
        <a href={siteConfig.sameAs[0]}>LinkedIn ↗</a><a href="#top">Back to top ↑</a></div>
    </footer>
  </main>;
}
