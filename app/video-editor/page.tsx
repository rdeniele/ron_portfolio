import type { Metadata } from "next";
import PersonaRoot from "@/components/persona/PersonaRoot";
import VideoPersona from "@/components/persona/video/VideoPersona";
import { videoFonts } from "@/lib/fonts";
import { personaMeta } from "@/lib/personas";

const meta = personaMeta.video;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.path },
};

export default function Page() {
  return (
    <PersonaRoot persona="video" fonts={videoFonts}>
      <VideoPersona />
    </PersonaRoot>
  );
}
