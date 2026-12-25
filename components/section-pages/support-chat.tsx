"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { MessageCircle, X } from "lucide-react";
import { useSiteLanguage } from "./language-provider";
import { pageDictionary } from "@/lib/i18n/pages";
import { apiUrl } from "@/lib/api-url";

type Message = { role: "user" | "assistant"; content: string };

function findLoginUrl(value: unknown): string | null {
  if (!value || typeof value !== "object") return null;
  for (const [key, item] of Object.entries(value)) {
    if (/login[_-]?url/i.test(key) && typeof item === "string") {
      try {
        const url = new URL(item);
        if (url.protocol === "https:" || url.protocol === "http:") return url.toString();
      } catch {
        // Ignore malformed login URLs.
      }
    }
    const nested = findLoginUrl(item);
    if (nested) return nested;
  }
  return null;
}



export function SupportChat() {
  const { language } = useSiteLanguage();
  const labels = pageDictionary[language].supportChat;
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [failed, setFailed] = useState<string | false>(false);
  const [qualificationOpen, setQualificationOpen] = useState(false);
  const [qualificationLoginUrl, setQualificationLoginUrl] = useState<string | null>(null);
  const [qualificationLoading, setQualificationLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, open, pending]);

  const submitPrompt = useCallback(async (rawContent: string) => {
    const content = rawContent.trim();
    if (!content || pending) return;

    const nextMessages: Message[] = [
      ...messages,
      ...(messages.length === 0 ? [{ role: "assistant" as const, content: labels.greeting }] : []),
      { role: "user", content },
    ];
    setMessages(nextMessages);
    setDraft("");
    setOpen(true);
    setPending(true);
    setFailed(false);

    try {
      const response = await fetch(apiUrl("/api/market/ai/chat/stream"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages, max_tokens: 1200 }),
      });
      if (response.status === 429) {
        setFailed(labels.limit);
        setQualificationOpen(true);
        setQualificationLoginUrl(null);
        setQualificationLoading(true);
        try {
          const languagesResponse = await fetch(apiUrl("/api/market/langs"), { cache: "no-store" });
          const languagesPayload: unknown = await languagesResponse.json();
          setQualificationLoginUrl(languagesResponse.ok ? findLoginUrl(languagesPayload) : null);
        } catch {
          setQualificationLoginUrl(null);
        } finally {
          setQualificationLoading(false);
        }
        return;
      }
      if (!response.ok || !response.body) {
        const payload = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(payload.error || "Request failed");
      }

      setMessages((current) => [...current, { role: "assistant", content: "" }]);
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let streamedContent = "";
      const appendEvent = (event: string) => {
        const eventName = event
          .split("\n")
          .find((line) => line.startsWith("event:"))
          ?.slice(6)
          .trim();
        if (eventName === "done") return;
        const data = event
          .split("\n")
          .filter((line) => line.startsWith("data:"))
          .map((line) => line.slice(5).trim())
          .join("\n");
        if (!data || data === "[DONE]") return;
        try {
          const payload: unknown = JSON.parse(data);
          if (!payload || typeof payload !== "object") return;
          const item = payload as {
            choices?: { delta?: { content?: unknown }; message?: { content?: unknown } }[];
            content?: unknown;
            data?: { content?: unknown };
          };
          const text = item.choices?.[0]?.delta?.content ?? item.choices?.[0]?.message?.content ?? item.data?.content ?? item.content;
          if (typeof text === "string" && text) {
            streamedContent += text;
            setMessages((current) => current.map((message, index) => index === current.length - 1 ? { ...message, content: streamedContent } : message));
          }
        } catch {
          // Ignore incomplete or non-JSON stream events.
        }
      };

      while (true) {
        const { value, done } = await reader.read();
        buffer += decoder.decode(value, { stream: !done });
        const events = buffer.split("\n\n");
        buffer = events.pop() || "";
        events.forEach(appendEvent);
        if (done) break;
      }
      if (buffer.trim()) appendEvent(buffer);
      if (!streamedContent) throw new Error("Empty response");
    } catch {
      setFailed(labels.failed);
    } finally {
      setPending(false);
    }
  }, [labels.greeting, messages, pending]);

  const submitPromptRef = useRef(submitPrompt);
  submitPromptRef.current = submitPrompt;

  useEffect(() => {
    function handlePrompt(event: Event) {
      const detail = (event as CustomEvent<{ prompt?: string; autoSend?: boolean }>).detail;
      const prompt = detail?.prompt;
      if (!prompt) return;
      setFailed(false);
      if (detail.autoSend) {
        void submitPromptRef.current(prompt);
        return;
      }
      setOpen(true);
      setDraft(prompt);
    }
    window.addEventListener("x-assistant:fill-prompt", handlePrompt);
    return () => window.removeEventListener("x-assistant:fill-prompt", handlePrompt);
  }, []);

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submitPrompt(draft);
  }

  return (
    <div
          className="fixed z-[70] flex flex-col items-end gap-3"
          style={{
            bottom: "max(1rem, env(safe-area-inset-bottom))",
            right: "max(1rem, env(safe-area-inset-right))",
          }}
        >
      {qualificationOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4" role="presentation" onClick={() => setQualificationOpen(false)}>
          <section role="dialog" aria-modal="true" aria-label={labels.qualification} onClick={(event) => event.stopPropagation()} className="w-full max-w-sm rounded-2xl border-2 border-black bg-white p-6 text-center text-gray-900 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-lg font-semibold">{labels.qualification}</h2>
              <button type="button" aria-label={labels.close} onClick={() => setQualificationOpen(false)} className="rounded-lg px-2 py-1 text-gray-500 hover:bg-gray-100">×</button>
            </div>
            {qualificationLoading ? (
              <p className="py-10 text-sm text-gray-500">{labels.qrLoading}</p>
            ) : qualificationLoginUrl ? (
              <a href={qualificationLoginUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-12 items-center justify-center rounded-xl bg-gray-900 px-5 text-sm font-medium text-white transition hover:bg-gray-700">
                {labels.openLogin}
              </a>
            ) : (
              <p className="py-10 text-sm text-gray-500">{labels.qrUnavailable}</p>
            )}
          </section>
        </div>
      )}
      {open && (
        <section role="dialog" aria-label={labels.title} className="flex h-[min(32rem,calc(100dvh-7rem))] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border-2 border-black bg-white shadow-2xl">
          <header className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
            <h2 className="text-sm font-semibold text-gray-900">{labels.title}</h2>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close prediction" className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-900">
              <X className="h-4 w-4" />
            </button>
          </header>
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.length === 0 && <p className="rounded-xl bg-gray-100 p-3 text-sm leading-6 text-gray-900">{labels.greeting}</p>}
            {messages.map((message, index) => (
              <p key={`${message.role}-${index}`} className={`max-w-[90%] whitespace-pre-wrap rounded-xl px-3 py-2.5 text-sm leading-6 ${message.role === "user" ? "ml-auto bg-gray-900 text-white" : "bg-gray-100 text-gray-900"}`}>
                {message.content}
              </p>
            ))}
            {pending && <p className="text-xs text-gray-500">{labels.waiting}</p>}
            {failed && <p className="text-xs leading-5 text-rose-600">{typeof failed === "string" ? failed : labels.failed}</p>}
            <div ref={bottomRef} />
          </div>
          <form onSubmit={sendMessage} className="flex items-end gap-2 border-t border-gray-200 p-3">
            <textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              maxLength={4000}
              rows={3}
              placeholder={labels.placeholder}
              className="min-h-20 max-h-36 min-w-0 flex-1 resize-y rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm leading-6 text-gray-900 outline-none placeholder:text-gray-500 focus:border-gray-500"
            />
            <button type="submit" disabled={pending || !draft.trim()} className="h-10 shrink-0 rounded-lg bg-gray-900 px-3 text-sm text-white transition hover:bg-gray-700 disabled:opacity-40">
              {labels.send}
            </button>
          </form>
        </section>
      )}
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={labels.open}
        aria-expanded={open}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-black bg-white text-black shadow-xl transition hover:bg-gray-100"
      >
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
      </button>
    </div>
  );
}
