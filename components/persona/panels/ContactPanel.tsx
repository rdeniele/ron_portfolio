"use client";

import { ArrowUpRight, EnvelopeSimple, GithubLogo, LinkedinLogo } from "@phosphor-icons/react";
import Script from "next/script";
import { contact } from "@/lib/site";

const socialIcon = { linkedin: LinkedinLogo, github: GithubLogo } as const;

export default function ContactPanel() {
  return (
    <div className="px-5 py-6 sm:px-7">
      <p className="text-lead leading-snug text-ink">{contact.prompt}</p>

      <a
        href={`mailto:${contact.email}`}
        data-autofocus
        className="pm-btn press mt-4 flex min-h-12 items-center gap-3 rounded-md border border-accent bg-accent-soft px-4 text-ink hover:bg-accent hover:text-on-accent"
      >
        <EnvelopeSimple size={20} aria-hidden="true" />
        <span className="min-w-0 flex-1 truncate">{contact.email}</span>
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>

      <div className="mt-3 flex flex-wrap gap-2">
        {contact.socials.map((s) => {
          const Icon = socialIcon[s.label as keyof typeof socialIcon];
          return (
            <a
              key={s.href}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="pm-btn press inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-3.5 text-fine text-muted hover:border-line-strong hover:text-ink"
            >
              {Icon && <Icon size={18} aria-hidden="true" />}
              {s.label}
            </a>
          );
        })}
      </div>

      <div className="mt-6 border-t border-line pt-5">
        <h3 className="label text-faint">or send a short brief</h3>
        <div className="mt-3 overflow-hidden rounded-md border border-line">
          <div data-tf-live={contact.typeformId} />
        </div>
        <Script src="https://embed.typeform.com/next/embed.js" strategy="lazyOnload" />
      </div>
    </div>
  );
}
