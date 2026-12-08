import { services } from "@/lib/site";
import type { PersonaId } from "@/lib/personas";

/** each persona leads with the services that belong to it, then the rest */
const lead: Record<PersonaId, string[]> = {
  web: [
    "web development & design",
    "web apps & dashboards",
    "mobile & desktop apps",
    "backend & api development",
    "website improvements & maintenance",
  ],
  game: ["web apps & dashboards", "mobile & desktop apps", "web development & design"],
  video: ["video editing", "digital marketing and content creation"],
  art: ["digital art", "digital marketing and content creation"],
};

export default function ServicesPanel({ persona }: { persona: PersonaId }) {
  const first = lead[persona]
    .map((t) => services.find((s) => s.title === t))
    .filter((s): s is (typeof services)[number] => Boolean(s));
  const rest = services.filter((s) => !first.includes(s));

  return (
    <div className="px-5 py-6 sm:px-7">
      <ul className="grid gap-3 sm:grid-cols-2">
        {first.map((s) => (
          <li key={s.title} className="rounded-md border border-line-strong bg-sunk p-4">
            <h3 className="text-body font-semibold text-ink">{s.title}</h3>
            <p className="mt-1.5 text-fine leading-relaxed text-muted">{s.description}</p>
          </li>
        ))}
      </ul>
      {rest.length > 0 && (
        <>
          <h3 className="label mt-7 text-faint">also available</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {rest.map((s) => (
              <li key={s.title} className="rounded-md border border-line px-3 py-1.5 text-fine text-muted">
                {s.title}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
