import Dossier from "@/components/handheld/Dossier";
import Handheld from "@/components/handheld/Handheld";
import { cartData } from "@/components/handheld/data";
import { handheldFonts } from "@/lib/fonts";
import { routeJsonLd, routeMetadata } from "@/lib/seo";

export const metadata = routeMetadata("dev");

const jsonLd = JSON.stringify(routeJsonLd("dev")).replace(/</g, "\\u003c");

export default function Page() {
  return (
    <div className={handheldFonts}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <Handheld data={cartData("dev")}>
        <Dossier id="dev" />
      </Handheld>
    </div>
  );
}
