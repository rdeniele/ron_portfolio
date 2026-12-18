import Portfolio from "@/components/portfolio/Portfolio";
import { routeJsonLd, routeMetadata } from "@/lib/seo";

export const metadata = routeMetadata("video");

const jsonLd = JSON.stringify(routeJsonLd("video")).replace(/</g, "\\u003c");

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <Portfolio discipline="video-editor" />
    </>
  );
}
