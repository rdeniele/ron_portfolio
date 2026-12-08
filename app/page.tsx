import { redirect } from "next/navigation";
import { defaultPath } from "@/lib/personas";

/** the site opens on the web page; the other crafts live at their own routes */
export default function Home() {
  redirect(defaultPath);
}
