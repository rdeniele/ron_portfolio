import { portfolioMarkdown } from "@/lib/knowledge";

export const dynamic = "force-static";

/** /llms.txt: the portfolio in plain markdown for ai assistants and answer engines */
export function GET() {
  return new Response(portfolioMarkdown(), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
