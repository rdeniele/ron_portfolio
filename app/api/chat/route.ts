import { portfolioMarkdown, specialistProfile } from "@/lib/knowledge";
import { contact } from "@/lib/site";

/*
 * "ask about me": a small chat that answers only from the portfolio,
 * through nvidia nim (an openai-compatible chat api).
 *
 * the api key stays here on the server (NVIDIA_API_KEY); the browser only
 * ever sees the answer text. there is no database: each request carries the
 * short conversation it needs, and nothing is stored.
 */

const BASE_URL = (process.env.NVIDIA_BASE_URL || "https://integrate.api.nvidia.com/v1").replace(/\/$/, "");
const MODEL = process.env.NVIDIA_MODEL || "z-ai/glm-5.3-flash";
const MAX_TURNS = 12;
const MAX_CHARS = 600;

const INSTRUCTIONS = `You are the assistant inside Ron Deniele D. Paragoso's portfolio. The people asking are mostly recruiters, hiring managers, clients and collaborators deciding whether to work with him.

Answer questions about Ron using only the profile below. Talk about him in the third person ("Ron built..."). Keep replies short, two to four sentences. Write plain text only, with no markdown, bullet symbols or emoji. Never use em dashes or en dashes; use commas or periods instead.

If the profile doesn't cover something, say you don't know and suggest emailing Ron at ${contact.email}. Don't invent clients, numbers, dates, tools or results. If someone wants to hire him, say he is open to full-time, contract and freelance remote work, mention the work that fits what they need, and give his email. If a question has nothing to do with Ron or his work, answer in one friendly line and steer back to what he does.`;

const fields = { dev: "software and web development", video: "video editing", art: "art and graphic design" };

function systemPrompt(scope: unknown) {
  const focused = scope === "dev" || scope === "video" || scope === "art";
  const rule = focused
    ? `Discuss ONLY Ron's ${fields[scope]} work, skills, experience, availability and contact. For other fields, briefly direct the visitor to the home page to switch portfolios. Never mention other services even if a project spans multiple fields.`
    : "For broad questions about Ron’s work, services, tools, experience, projects or fit, ALWAYS give three separate short paragraphs, starting with the exact labels Dev:, Video:, and Art: in that order. Use exactly one concise sentence per label, including a concrete example in each. Answer specific single-topic, contact or availability questions directly.";
  return [INSTRUCTIONS, rule, "# Ron's profile", focused ? specialistProfile(scope) : portfolioMarkdown()].join("\n\n");
}

/** best effort per-instance limit, so one visitor can't run up the bill */
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now(), windowMs = 10 * 60 * 1000, max = 20;
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > max;
}

type Turn = { role: "user" | "assistant"; content: string };

const plain = (message: string, status: number) =>
  new Response(message, { status, headers: { "content-type": "text/plain; charset=utf-8" } });

function readMessages(body: unknown): Turn[] | null {
  if (!body || typeof body !== "object" || !Array.isArray((body as { messages?: unknown }).messages)) return null;
  const raw = (body as { messages: unknown[] }).messages.slice(-MAX_TURNS);
  const out: Turn[] = [];
  for (const m of raw) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim().slice(0, role === "user" ? MAX_CHARS : 2000);
    if (text) out.push({ role, content: text });
  }
  while (out.length && out[0].role !== "user") out.shift();
  if (!out.length || out[out.length - 1].role !== "user") return null;
  return out;
}

/** reasoning models wrap their thinking in <think> tags; visitors only get the answer */
const visible = (raw: string) => raw.replace(/<think>[\s\S]*?(<\/think>|$)/g, "").replace(/^\s+/, "");

export async function POST(request: Request) {
  const key = process.env.NVIDIA_API_KEY;
  if (!key) return plain("the chat is not switched on yet. email works though: " + contact.email, 503);

  // only this site's own pages may call it from a browser
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) return plain("not allowed", 403);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return plain("that's a lot of questions. give it a few minutes, or email " + contact.email, 429);

  let messages: Turn[] | null;
  let scope: unknown;
  try {
    const input = await request.json();
    scope = input?.scope;
    messages = readMessages(input);
  } catch {
    messages = null;
  }
  if (!messages) return plain("send a question", 400);

  let upstream: Response;
  try {
    upstream = await fetch(`${BASE_URL}/chat/completions`, {
      method: "POST",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json", accept: "text/event-stream" },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: "system", content: systemPrompt(scope) }, ...messages],
        stream: true,
        max_tokens: 600,
        temperature: 0.3,
      }),
      signal: request.signal,
    });
  } catch (error) {
    console.error("chat fetch failed", error);
    return plain("the chat could not be reached, try again.", 502);
  }

  if (!upstream.ok || !upstream.body) {
    console.error("chat upstream", upstream.status, await upstream.text().catch(() => ""));
    const note =
      upstream.status === 401 || upstream.status === 403 ? "the chat key is not working yet." :
      upstream.status === 429 ? "the chat is busy right now, try again in a minute." :
      upstream.status === 404 ? "Chat is unavailable. Email " + contact.email + " instead." :
      "the chat hit a snag, try again.";
    return plain(note, 502);
  }

  // the nim stream is server-sent events; pass on only the answer text
  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      let buffer = "", raw = "", sent = 0;
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          for (const line of lines) {
            const data = line.trim();
            if (!data.startsWith("data:")) continue;
            const payload = data.slice(5).trim();
            if (payload === "[DONE]") continue;
            try {
              const delta = JSON.parse(payload)?.choices?.[0]?.delta?.content;
              if (typeof delta === "string") raw += delta;
            } catch {
              /* a keep-alive or partial line; the next chunk completes it */
            }
          }
          const text = visible(raw);
          if (text.length > sent) {
            controller.enqueue(encoder.encode(text.slice(sent)));
            sent = text.length;
          }
        }
      } catch (error) {
        console.error("chat stream", error);
        controller.enqueue(encoder.encode("\nthe connection dropped, try again."));
      } finally {
        controller.close();
      }
    },
    cancel() {
      void reader.cancel();
    },
  });

  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
}
