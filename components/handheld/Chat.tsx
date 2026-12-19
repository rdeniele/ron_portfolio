"use client";

import type { StageId } from "@/components/stage/config";
import { useEffect, useImperativeHandle, useRef, useState, type FormEvent, type ReactNode, type Ref } from "react";

type Line = { role: "user" | "assistant"; content: string };
export type ChatInput = "up" | "down" | "left" | "right" | "a" | "start";
export type ChatHandle = { press: (button: ChatInput) => void };

/** questions worth asking, the kind a recruiter or client would; the first four open the chat */
export type ChatScope = StageId | "home";
const topics = {
  home: "development, video editing and art",
  dev: "development",
  video: "video editing",
  art: "art and graphic design",
};
const questions = {
  home: ["What services does Ron offer?", "What are his best projects?", "Which tools does he use?", "What’s his story?"],
  dev: ["What apps has Ron built?", "What’s his tech stack?", "What AI work has he done?", "Can he build a SaaS product?"],
  video: ["What videos does Ron edit?", "Can he make app demos?", "What editing tools does he use?", "Has he made AI ads?"],
  art: ["What does Ron design?", "Can he design packaging?", "What design tools does he use?", "Show me his branding work."],
};
const common = ["Is he open to work?", "How do I contact him?", "Can he work remotely?"];

/** three questions not asked yet, turning through the list as the chat goes on */
function nextQuestions(log: Line[], scope: ChatScope): string[] {
  const asked = new Set(log.filter((l) => l.role === "user").map((l) => l.content.trim().toLowerCase()));
  const rest = [...questions[scope], ...common].filter((q) => !asked.has(q.toLowerCase()));
  if (!rest.length) return [];
  const start = (asked.size * 3) % rest.length;
  return [...rest.slice(start), ...rest.slice(0, start)].slice(0, 3);
}


/** the site writes without long dashes, and so does its chat */
const tidy = (text: string) => text.replace(/\s*[—–]\s*/g, ", ");

/**
 * "ask about me": a chat on the handheld's screen. answers come from
 * /api/chat, which only knows what this portfolio says. the conversation
 * lives in this tab (sessionStorage) and nowhere else.
 */
export default function Chat({ ref, art, scope = "home" }: { ref?: Ref<ChatHandle>; art?: ReactNode; scope?: ChatScope }) {
  const storageKey = "hh-chat-" + scope;
  const suggestions = questions[scope];
  const [log, setLog] = useState<Line[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      return JSON.parse(sessionStorage.getItem(storageKey) ?? "[]") as Line[];
    } catch {
      return [];
    }
  });
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [pick, setPick] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const abort = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!busy) {
      try { sessionStorage.setItem(storageKey, JSON.stringify(log.slice(-20))); }
      catch { /* Keep chatting when tab storage is unavailable. */ }
    }
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [log, busy, storageKey]);

  useEffect(() => () => abort.current?.abort(), []);

  const ask = async (question: string) => {
    const q = question.trim().slice(0, 600);
    if (!q || busy) return;
    const history: Line[] = [...log, { role: "user", content: q }];
    setLog([...history, { role: "assistant", content: "" }]);
    setDraft("");
    setBusy(true);
    const controller = new AbortController();
    abort.current = controller;
    const write = (text: string) =>
      setLog((l) => [...l.slice(0, -1), { role: "assistant", content: tidy(text) }]);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ scope, messages: history.slice(-12) }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) {
        write((await res.text()) || "the chat is not available right now.");
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let text = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        text += decoder.decode(value, { stream: true });
        write(text);
      }
      if (!text.trim()) write("no answer came back, try asking again.");
    } catch (error) {
      if ((error as Error).name !== "AbortError") write("the connection dropped, try again.");
    } finally {
      setBusy(false);
      abort.current = null;
    }
  };

  const scroll = (d: number) => scroller.current?.scrollBy({ top: d * 40 });

  useImperativeHandle(ref, () => ({
    press(button) {
      if (log.length === 0) {
        // before the first question, the pad picks a suggestion
        if (button === "up") setPick((p) => (p + suggestions.length) % (suggestions.length + 1));
        if (button === "down") setPick((p) => (p + 1) % (suggestions.length + 1));
        if (button === "a" || button === "start") {
          if (pick < suggestions.length) void ask(suggestions[pick]);
          else input.current?.focus();
        }
        return;
      }
      if (button === "up") scroll(-1);
      if (button === "down") scroll(1);
      if (button === "a" || button === "start") input.current?.focus();
    },
  }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    void ask(draft);
  };

  return (
    <div className="hh-chat">
      <div className="hh-chat-log" ref={scroller} aria-live="polite">
        {log.length === 0 ? (
          <>
            {art}
            <p className="hh-chat-intro">Ask about Ron’s work in {topics[scope]}. This AI uses Ron’s portfolio and can make mistakes.</p>
            <ul className="hh-chat-picks">
              {suggestions.map((s, i) => (
                <li key={s}>
                  <button type="button" className={i === pick ? "is-on" : undefined} onClick={() => ask(s)}>
                    <span className="hh-cursor" aria-hidden="true">{i === pick ? "▶" : ""}</span>{s}
                  </button>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            {log.map((line, i) => (
              <p key={i} className={`hh-chat-line is-${line.role}`}>
                <b>{line.role === "user" ? "you" : "ai"}</b>
                {line.content || (busy && i === log.length - 1 ? <span className="hh-chat-dots" aria-label="thinking">...</span> : null)}
              </p>
            ))}
            {!busy && nextQuestions(log, scope).length > 0 && (
              <div className="hh-chat-next">
                <p className="hh-chat-next-label">try asking</p>
                <ul className="hh-chat-picks">
                  {nextQuestions(log, scope).map((q) => (
                    <li key={q}>
                      <button type="button" onClick={() => ask(q)}>
                        <span className="hh-cursor" aria-hidden="true">{"\u25B6"}</span>{q}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </div>
      <form className={`hh-chat-form${log.length === 0 && pick === suggestions.length ? " is-on" : ""}`} onSubmit={submit}>
        <label className="hh-sr" htmlFor="hh-chat-input">Ask the AI about Ron</label>
        <input
          id="hh-chat-input"
          ref={input}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Escape") { e.stopPropagation(); input.current?.blur(); } }}
          placeholder={busy ? "Thinking..." : scope === "home" ? "Ask about Ron" : "Ask about " + topics[scope]}
          maxLength={600}
          autoComplete="off"
          enterKeyHint="send"
          disabled={busy}
        />
        <button type="submit" disabled={busy || !draft.trim()}>Ask</button>
      </form>
    </div>
  );
}
