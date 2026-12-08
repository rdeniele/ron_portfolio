"use client";

import { useState } from "react";
import { careerBlurb, experience } from "@/lib/site";

/** company > roles, flattened into one chronological track */
const track = experience.flatMap((company) =>
  company.roles.map((role) => ({
    ...role,
    company: company.company,
    location: company.location,
    key: `${company.company}-${role.title}-${role.period}`,
  })),
);

export default function CareerPanel() {
  const [selected, setSelected] = useState(track[0].key);
  const active = track.find((r) => r.key === selected) ?? track[0];

  return (
    <div className="grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)]">
      <div className="border-b border-line px-5 py-5 md:border-r md:border-b-0 sm:px-6">
        <p className="text-fine leading-relaxed text-muted">{careerBlurb}</p>
        <ol className="mt-4 space-y-1">
          {track.map((role, i) => {
            const on = role.key === selected;
            return (
              <li key={role.key}>
                <button
                  type="button"
                  onClick={() => setSelected(role.key)}
                  aria-current={on || undefined}
                  data-autofocus={i === 0 || undefined}
                  className={`pm-btn press flex min-h-11 w-full items-center justify-between gap-3 rounded-md border px-3 py-2 text-left ${
                    on ? "border-accent bg-accent-soft" : "border-transparent hover:bg-sunk"
                  }`}
                >
                  <span className="min-w-0">
                    <span className={`block truncate text-fine ${on ? "text-ink" : "text-muted"}`}>
                      {role.company}
                    </span>
                    <span className="label block truncate text-faint">{role.title}</span>
                  </span>
                  <span className="label shrink-0 text-faint">{role.period}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="px-5 py-5 sm:px-7" aria-live="polite">
        <h3 className="font-serif text-title leading-tight text-ink">{active.title}</h3>
        <p className="mt-1.5 text-fine text-muted">
          {active.company}, {active.location}
          {active.type ? ` (${active.type})` : ""}
        </p>
        <p className="label mt-1 text-accent-ink">{active.period}</p>
        <ul className="mt-5 space-y-3">
          {active.bullets.map((b) => (
            <li key={b} className="flex gap-3 text-fine leading-relaxed text-muted">
              <span aria-hidden="true" className="mt-[0.6rem] h-px w-3 shrink-0 bg-line-strong" />
              {b}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
