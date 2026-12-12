import type { Metadata } from "next";
import RefApp from "@/components/stage/RefApp";
import { stageFonts } from "@/lib/fonts";
import { personaMeta } from "@/lib/personas";

const meta = personaMeta.video;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.path },
};

export default function Page() {
  return (
    <div className={stageFonts}>
      <RefApp id="video" />
    </div>
  );
}
