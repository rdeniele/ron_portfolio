import type { Metadata } from "next";
import PersonaRoot from "@/components/persona/PersonaRoot";
import GamePersona from "@/components/persona/game/GamePersona";
import { gameFonts } from "@/lib/fonts";
import { personaMeta } from "@/lib/personas";

const meta = personaMeta.game;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.path },
};

export default function Page() {
  return (
    <PersonaRoot persona="game" fonts={gameFonts}>
      <GamePersona />
    </PersonaRoot>
  );
}
