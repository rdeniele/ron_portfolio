import type { Metadata } from "next";
import PersonaRoot from "@/components/persona/PersonaRoot";
import WebPersona from "@/components/persona/web/WebPersona";
import { webFonts } from "@/lib/fonts";
import { personaMeta } from "@/lib/personas";

const meta = personaMeta.web;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.path },
};

export default function Page() {
  return (
    <PersonaRoot persona="web" fonts={webFonts}>
      <WebPersona />
    </PersonaRoot>
  );
}
