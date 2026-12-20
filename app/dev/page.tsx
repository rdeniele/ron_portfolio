import Portfolio from "@/components/portfolio/Portfolio";

import { routeJsonLd } from "@/lib/seo";

const jsonLd = JSON.stringify(routeJsonLd("home")).replace(/</g, "\\u003c");

export default function DeveloperPage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    <Portfolio />
  </>;
}
