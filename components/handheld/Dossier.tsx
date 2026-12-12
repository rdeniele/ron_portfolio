import Link from "next/link";
import type { StageId } from "@/components/stage/config";
import { refContent } from "@/components/stage/content";
import { career, routeSeo } from "@/lib/seo";
import { about, contact, devProfile, skillGroups } from "@/lib/site";
import { products, affiliates } from "@/lib/shop";
import { carts } from "./data";

const crafts: Record<StageId, string> = { dev: "development", video: "video editing", art: "art and design" };

/**
 * the whole handheld as plain, server-rendered reading: what search engines,
 * answer engines and screen readers get. it says what the screens say.
 */
export default function Dossier({ id }: { id: StageId }) {
  const seo = routeSeo[id];
  const content = refContent[id];
  const skills = id === "dev"
    ? [{ group: "stack", skills: devProfile.stack }, { group: "process", skills: devProfile.process }, ...skillGroups]
    : skillGroups;

  return (
    <article className="hh-doc" aria-labelledby="doc-title">
      <header className="hh-doc-head">
        <p className="hh-doc-kicker">{crafts[id]} portfolio · philippines · remote</p>
        <h2 id="doc-title">Ron Deniele D. Paragoso, {seo.jobTitle}</h2>
        <p className="hh-doc-lede">{seo.headline}</p>
        <p>{seo.headline === content.intro ? "" : `${content.intro} `}{devProfile.availability}, working remotely from the philippines.</p>
        <p><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
      </header>

      <section aria-labelledby="doc-about">
        <h3 id="doc-about">About me</h3>
        <p>{about.lede}</p>
        {about.sections.map((s) => (
          <p key={s.label}><strong>{s.label}.</strong> {s.body}</p>
        ))}
      </section>

      <section aria-labelledby="doc-ai">
        <h3 id="doc-ai">AI expertise</h3>
        <ul>{seo.ai.map((line) => <li key={line}>{line}</li>)}</ul>
      </section>

      <section aria-labelledby="doc-skills">
        <h3 id="doc-skills">Skills</h3>
        <dl>
          {skills.map((g) => (
            <div key={g.group}>
              <dt>{g.group}</dt>
              <dd>{g.skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="doc-services">
        <h3 id="doc-services">Services</h3>
        <ul>{seo.services.map((s) => <li key={s.name}><strong>{s.name}.</strong> {s.description}</li>)}</ul>
      </section>

      <section aria-labelledby="doc-work">
        <h3 id="doc-work">Selected work</h3>
        {content.sections.map((section) => (
          <div key={section.id}>
            <h4>{section.title}</h4>
            <ul>
              {section.items.map((w) => (
                <li key={w.title}>
                  <strong>{w.title}.</strong> {w.description}
                  {w.technologies?.length ? <> Built with {w.technologies.join(", ")}.</> : null}
                  {(w.liveUrl || w.links?.length) && (
                    <> {[...(w.liveUrl && !w.links?.some((l) => l.href === w.liveUrl) ? [{ label: "visit site", href: w.liveUrl }] : []), ...(w.links ?? [])].map((l, i) => (
                      <span key={l.href}>{i > 0 && ", "}<a href={l.href} rel="noopener noreferrer" target="_blank">{l.label}</a></span>
                    ))}</>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
        {content.other.length > 0 && (
          <p>Also: {content.other.map((w) => w.title).join(", ")}.</p>
        )}
      </section>

      <section aria-labelledby="doc-experience">
        <h3 id="doc-experience">Experience</h3>
        {career.map((job) => (
          <div key={job.company}>
            <h4>{job.company}, {job.location}</h4>
            {job.roles.map((r) => (
              <div key={r.title + r.period}>
                <p><strong>{r.title}</strong>, {r.period}</p>
                <ul>{r.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              </div>
            ))}
          </div>
        ))}
      </section>

      <section aria-labelledby="doc-faq">
        <h3 id="doc-faq">Questions</h3>
        <dl>
          {seo.faq.map(({ q, a }) => (
            <div key={q}>
              <dt>{q}</dt>
              <dd>{a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="doc-shop">
        <h3 id="doc-shop">Shop</h3>
        <ul>
          {products.map((p) => <li key={p.href}><a href={p.href} target="_blank" rel="noopener noreferrer">{p.name}</a>, {p.price}. {p.tagline}</li>)}
          {affiliates.map((a) => <li key={a.href}><a href={a.href} target="_blank" rel="sponsored noopener noreferrer">{a.name}</a> on {a.store} (affiliate link)</li>)}
        </ul>
      </section>

      <section aria-labelledby="doc-contact">
        <h3 id="doc-contact">Contact</h3>
        <ul>
          <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
          {contact.socials.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
        </ul>
        <p>
          Other portfolios:{" "}
          {carts.filter((c) => c.id !== id).map((c, i) => (
            <span key={c.id}>{i > 0 && ", "}<Link href={c.path}>{crafts[c.id]}</Link></span>
          ))}
          , <Link href="/blog">writing</Link>{id === "dev" && <>, <Link href="/web/game">game development</Link></>}.
        </p>
      </section>
    </article>
  );
}
