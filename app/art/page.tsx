import type { Metadata } from "next";
import PersonaRoot from "@/components/persona/PersonaRoot";
import ArtPersona from "@/components/persona/art/ArtPersona";
import { artFonts } from "@/lib/fonts";
import { personaMeta } from "@/lib/personas";

const meta = personaMeta.art;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.path },
};

export default function Page() {
  return (
    <PersonaRoot persona="art" fonts={artFonts}>
      <ArtPersona />
    </PersonaRoot>
  );
}
