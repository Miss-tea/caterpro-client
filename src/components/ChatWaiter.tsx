"use client";
import { useState } from "react";
import { Bell, Send, X } from "lucide-react";

type Message = { role: "user" | "model"; text: string };

export default function ChatWaiter() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  async function send(text = input.trim()) {
    if (!text || loading) return;
    const next = [...messages, { role: "user" as const, text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    setFailed(false);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Assistant is unavailable");
      setMessages((current) => [...current, { role: "model", text: data.reply || "No response." }]);
    } catch {
      setFailed(true);
      setMessages((current) => [
        ...current,
        { role: "model", text: "I couldn't answer that. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    send();
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open CaterPro waiter"
        className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-turmeric text-ink shadow-lg"
      >
        <Bell />
      </button>
      {open && (
        <section className="fixed bottom-24 right-5 z-50 flex h-[480px] w-[min(360px,calc(100vw-40px))] flex-col rounded-3xl border border-enamel/20 bg-white shadow-xl">
          <header className="flex items-center justify-between rounded-t-3xl bg-enamel p-4 text-white">
            <b>CaterPro Waiter</b>
            <button onClick={() => setOpen(false)} aria-label="Close chat"><X /></button>
          </header>
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.length === 0 && (
              <p className="text-sm opacity-70">Ask about packages, guest counts, menus, or budgets.</p>
            )}
            {messages.map((message, index) => (
              <p key={index} className={`max-w-[85%] rounded-2xl p-3 text-sm ${message.role === "user" ? "ml-auto bg-turmeric" : "bg-steel"}`}>
                {message.text}
              </p>
            ))}
            {loading && (
              <div aria-label="Assistant typing" className="flex w-fit gap-1 rounded-2xl bg-steel p-3">
                <span className="size-2 animate-bounce rounded-full bg-enamel" />
                <span className="size-2 animate-bounce rounded-full bg-enamel [animation-delay:150ms]" />
                <span className="size-2 animate-bounce rounded-full bg-enamel [animation-delay:300ms]" />
              </div>
            )}
            {failed && !loading && (
              <button
                type="button"
                onClick={() => {
                  const lastUser = [...messages].reverse().find((message) => message.role === "user");
                  if (lastUser) send(lastUser.text);
                }}
                className="text-sm font-semibold text-chili underline"
              >
                Retry
              </button>
            )}
          </div>
          <form onSubmit={submit} className="flex gap-2 border-t p-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask the waiter..."
              className="min-w-0 flex-1 rounded-full border px-4"
            />
            <button type="submit" aria-label="Send" className="grid size-10 place-items-center rounded-full bg-enamel text-white">
              <Send size={18} />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
