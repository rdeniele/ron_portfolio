import { CopyEmail } from "./DeveloperInteractions";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, DownloadSimple, GithubLogo, LinkedinLogo } from "@phosphor-icons/react/dist/ssr";
import { experience, siteConfig } from "@/lib/site";
import { handheldFonts } from "@/lib/fonts";
import ArcadeLink from "../handheld/ArcadeLink";
import { collection } from "./collection";
import { PanelLink } from "./Panel";
import ProjectStack from "./ProjectStack";
import Viewer from "./Viewer";
import d from "./developer.module.css";

const selected = [
  ["Run Thru", "Run Thru", "Browser rhythm game", "I rebuilt my first college game in JavaScript and Canvas. Pick a runner and punch, swing or kick to the beat. The music clock keeps every hit in sync, even on mute."],
  ["tambay", "Tambay", "Community app", "I built voice rooms, screen sharing and a shared music queue for friends across web, Android and Windows. Tambay reached 336 signups in its first three days."],
  ["betacode", "BetaCode", "AI coding agent", "I built a desktop app and CLI that edit code, run tests and show each change for review. Developers can connect a local model and keep their code on their machine."],
  ["wisker", "Wisker", "Interactive learning for kids", "I’m building Wisker so kids can practice math by counting fruit and sharing chocolate. Parents and teachers will be able to subscribe with one seat per child."],
  ["Vitcola store", "Vitcola", "Interactive storefront", "I built a concept store where shoppers can shake a virtual can, scroll through three flavors and fill a fridge with 12-packs."],
  ["Camel House", "Camel House", "Interactive web design", "I turned a property listing into a room-by-room tour that unfolds as visitors scroll."],
] as const;

export function DeveloperHero() {
  return <section className={d.hero}>
    <div>
      <p className={d.hello}>Hi, I’m Ron Paragoso.</p>
      <h1>Full-stack<br />Developer<span>.</span></h1>
      <p className={d.pitch}>I build web apps, AI tools and software for mobile and desktop. I also happen to love design.</p>
      <div className={d.buttons}>
        <a href="#work">Explore my work <ArrowDown weight="bold" /></a>
        <a href="/ron-paragoso-resume.pdf" download>Download résumé <DownloadSimple weight="bold" /></a>
      </div>
      <div className={d.status}>Open to work <span>·</span> Philippines <span>·</span> Remote</div>
    </div>
    <div className={d.portrait}>
      <PanelLink id="about">
        <Image src="/portfolio/ron-halftone.png" alt="Read Ron Paragoso’s story" width={1254} height={1254} sizes="(max-width: 760px) min(62vw, 280px), 39vw" preload />
      </PanelLink>
    </div>
  </section>;
}

export function Projects() {
  const more = collection.web.filter(w => !selected.some(([title]) => title === w.title));
  return <section id="work" className={d.work}>
    <ProjectStack>
      {selected.map(([title, name, kind, copy], index) => {
        const project = collection.web.find(w => w.title === title)!;
        const url = project.liveUrl ?? project.links?.[0]?.href;
        return <article key={name}>
          <Viewer work={{...project, title:name}} />
          <div>
            <small><span aria-hidden="true">{String(index + 1).padStart(2, "0")} / {String(selected.length).padStart(2, "0")}</span>{kind}</small>
            <h3>{name}</h3>
            <p>{copy}</p>
            {url && <a href={url} target="_blank" rel="noreferrer">{project.category === "game development" ? "Play game" : project.liveUrl ? "Visit site" : project.links?.[0].label} <ArrowUpRight /></a>}
            {(title === "tambay" || title === "wisker") && <Link href={title === "tambay" ? "/blog/how-i-built-tambay" : "/blog/how-i-made-wisker"}>Read the story <ArrowUpRight /></Link>}
          </div>
        </article>;
      })}
    </ProjectStack>
    <details className={d.archive}>
      <summary>More projects ({more.length})</summary>
      <div>{more.map(w => <article key={w.title}><Viewer work={w} /><h3>{w.title}</h3></article>)}</div>
    </details>
  </section>;
}

export function Experience() {
  return <section id="experience" className={d.experience}>
    <h2>Experience<span>.</span></h2>
    <div>{experience.map(job => <article key={job.company}>
      <h3>{job.company}</h3>
      {job.roles.map(role => <details key={role.period}>
        <summary><strong>{role.title}</strong><small>{role.period} · {job.location}</small></summary>
        <ul>{role.bullets.map(line => <li key={line}>{line}</li>)}</ul>
      </details>)}
    </article>)}</div>
  </section>;
}

export function DeveloperFooter() {
  return <footer id="contact" className={d.contact}>
    <div>
      <h2>Let’s build something<span>.</span></h2>
      <a href={"mailto:" + siteConfig.email}>{siteConfig.email} <ArrowUpRight /></a>
      <CopyEmail email={siteConfig.email} />
      <nav aria-label="Profiles">
        <a href={siteConfig.sameAs[1]}><GithubLogo size={20} />GitHub</a>
        <a href={siteConfig.sameAs[0]}><LinkedinLogo size={20} />LinkedIn</a>
        <PanelLink id="about">My story</PanelLink>
        <Link href="/shop">Shop</Link>
      </nav>
    </div>
    <div className={d.fun}>
      <Image src="/portfolio/ron-badge.webp" width={108} height={108} alt="" />
      <ArcadeLink fonts={handheldFonts} />
    </div>
    <nav aria-label="Creative portfolios">Other creative work
      <Link href="/video-editor">Video editing ↗</Link>
      <Link href="/art">Art & design ↗</Link>
    </nav>
  </footer>;
}
