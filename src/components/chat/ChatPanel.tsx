"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface Msg {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  "Why am I tired today?",
  "Build me a workout for today.",
  "How should I eat this week?",
  "Am I overtraining?",
  "What goal should I focus on next?",
];

export function ChatPanel() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);

  async function send(text: string) {
    if (!text.trim() || busy) return;
    const userMsg: Msg = { id: crypto.randomUUID(), role: "user", content: text };
    setMessages((m) => [...m, userMsg]);
    setDraft("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMsg].map((m) => ({ role: m.role, content: m.content })) }),
      });
      const data = await res.json();
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: "assistant", content: data.reply ?? "(no reply)" }]);
    } catch {
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: "assistant", content: "Network error." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col h-[70vh]">
      <div className="flex-1 overflow-y-auto space-y-3 p-1">
        {messages.length === 0 && (
          <div className="space-y-3">
            <p className="text-sm text-ink-muted">
              Ask anything about your sleep, training, recovery, diet, or goals. Answers are grounded in your data.
            </p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button key={s} onClick={() => send(s)} className="pill hover:text-ink hover:border-accent/40">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m) => (
          <div key={m.id} className={cn("max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm whitespace-pre-wrap leading-relaxed", m.role === "user" ? "ml-auto bg-accent/10 border border-accent/20" : "bg-bg-subtle border border-border")}>
            {m.content}
          </div>
        ))}
        {busy && <div className="text-xs text-ink-faint">Coach is thinking…</div>}
      </div>
      <form
        onSubmit={(e) => { e.preventDefault(); send(draft); }}
        className="flex gap-2 mt-3 pt-3 border-t border-border"
      >
        <input
          className="input flex-1"
          placeholder="Ask the coach…"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
        <Button type="submit" variant="primary" disabled={busy}>Send</Button>
      </form>
    </div>
  );
}
