"use client";

import { useState } from "react";
import { skillGroups } from "@/lib/site";
import { gameStack, type PersonaId } from "@/lib/personas";

type Group = { group: string; skills: string[] };

/** the group a persona opens on; the others stay one tab away */
const order: Record<PersonaId, string[]> = {
  web: ["development", "analytics", "design & video", "marketing & content"],
  game: ["development", "design & video", "analytics", "marketing & content"],
  video: ["design & video", "marketing & content", "development", "analytics"],
  art: ["design & video", "marketing & content", "development", "analytics"],
};

export default function SkillsPanel({ persona }: { persona: PersonaId }) {
  const groups: Group[] = [
    ...(persona === "game" ? [{ group: "game stack", skills: gameStack }] : []),
    ...order[persona]
      .map((g) => skillGroups.find((s) => s.group === g))
      .filter((g): g is Group => Boolean(g)),
  ];
  const [selected, setSelected] = useState(0);
  const active = groups[selected];

  return (
    <div className="px-5 py-6 sm:px-7">
      <div role="tablist" aria-label="skill groups" className="flex flex-wrap gap-2">
        {groups.map((g, i) => (
          <button
            key={g.group}
            type="button"
            role="tab"
            id={`skill-tab-${i}`}
            aria-selected={selected === i}
            aria-controls="skill-list"
            data-autofocus={i === 0 || undefined}
            onClick={() => setSelected(i)}
            className={`pm-btn press inline-flex min-h-11 items-center gap-2 rounded-md border px-3.5 text-fine ${
              selected === i
                ? "border-accent bg-accent-soft text-ink"
                : "border-line text-muted hover:border-line-strong hover:text-ink"
            }`}
          >
            {g.group}
            <span className="label text-faint">{g.skills.length}</span>
          </button>
        ))}
      </div>

      <ul
        id="skill-list"
        role="tabpanel"
        aria-labelledby={`skill-tab-${selected}`}
        className="mt-6 grid gap-2 sm:grid-cols-2"
      >
        {active.skills.map((skill) => (
          <li key={skill} className="rounded-md border border-line bg-sunk px-4 py-3 text-fine text-ink">
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}
