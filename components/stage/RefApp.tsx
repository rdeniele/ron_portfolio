import Link from "next/link";
import { ArrowDown, ArrowDownRight, ArrowUp, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { disciplines } from "@/lib/personas";
import { contact } from "@/lib/site";
import type { StageId } from "./config";
import { refContent, resume } from "./content";
import Portrait from "./Portrait";
import Works from "./Works";
import "./ref.css";

const paths: Record<StageId, string> = { dev: "/dev", video: "/video-editor", art: "/art" };

export default function RefApp({ id }: { id: StageId }) {
  const { intro, role, sections, other, worksTitle } = refContent[id];

  return (
    <div className="portfolio" data-craft={id} id="top">
      <a className="stage-skip" href="#main">Skip to content</a>
      <header className="stage-header">
        <div className="stage-frame stage-header-inner">
          <Link className="stage-mark" href="#top" aria-label="Ron Paragoso home">rp<span>.</span></Link>
          <nav className="craft-nav" aria-label="Portfolio versions">
            {disciplines.map(({ path, nav }) => (
              <Link key={path} href={path === paths[id] ? "#top" : `${path}#top`} aria-current={path === paths[id] ? "page" : undefined}>{nav}</Link>
            ))}
          </nav>
          <a className="stage-contact-link" href="#contact">
            Contact <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <div className="stage-frame stage-story">
          <section className="stage-intro" aria-labelledby="stage-name">
            <p className="stage-label stage-role"><span aria-hidden="true" />{role}</p>
            <h1 id="stage-name">Ron <span>Paragoso<span className="stage-period">.</span></span></h1>
            <p className="stage-intro-copy">{intro}</p>
            <div className="stage-intro-actions">
              <a className="stage-button" href="#work">View work <ArrowDownRight size={19} weight="bold" aria-hidden="true" /></a>
              <a className="stage-text-link" href="#experience">Experience <ArrowDown size={16} weight="bold" aria-hidden="true" /></a>
            </div>
          </section>

          <Portrait key={id} id={id} />

          <section className="stage-experience" id="experience" tabIndex={-1} aria-labelledby="experience-title">
            <h2 id="experience-title">Experience<span>.</span></h2>
            <ol className="stage-timeline">
              {resume.map(({ period, place, role, points }) => (
                <li key={place} data-stage-stop className="stage-entry">
                  <p className="stage-label">{period}</p>
                  <h3>{place}</h3>
                  <p className="stage-entry-role">{role}</p>
                  <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <Works id={id} title={worksTitle} sections={sections} other={other} />
      </main>

      <footer id="contact" tabIndex={-1} className="stage-footer">
        <div className="stage-frame">
          <div className="stage-footer-main">
            <div>
              <p className="stage-label">Contact</p>
              <h2>Let’s work<br />together<span>.</span></h2>
            </div>
            <a className="stage-email" href={`mailto:${contact.email}`}>
              {contact.email} <ArrowUpRight size={22} weight="bold" aria-hidden="true" />
            </a>
          </div>
          <div className="stage-footer-links">
            <div>
              {contact.socials.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
              <Link href="/blog">Writing</Link>
              {id === "dev" && <Link href="/web/game">Game dev</Link>}
            </div>
            <a href="#top">Back to top <ArrowUp size={15} weight="bold" aria-hidden="true" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
