import { useEffect, useRef, useState } from "react";
import { SendHorizontal } from "lucide-react";
import api from "../services/api";
import ChatMessage from "../components/ChatMessage";
import { sampleChatHistory } from "../data/sampleData";

function AIChat() {
  const [messages, setMessages] = useState(sampleChatHistory);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!input.trim() || loading) {
      return;
    }

    const userMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: input.trim()
    };

    setMessages((current) => [...current, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await api.post("/ai-coach-chat", { message: userMessage.content });
      const reply =
        response.data?.reply ||
        response.data?.response ||
        response.data?.message ||
        "I can help you restructure training and meals around travel, recovery, and schedule changes.";

      setMessages((current) => [...current, { id: crypto.randomUUID(), role: "assistant", content: reply }]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content:
            "While offline, I suggest lowering workout density, prioritizing protein at each meal, and planning short hotel-room sessions."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[0.72fr_0.28fr]">
      <section className="glass-panel flex h-[78vh] flex-col rounded-[2rem]">
        <div className="border-b border-white/20 px-6 py-5 dark:border-white/10">
          <p className="text-sm uppercase tracking-[0.28em] text-brand-500">AROMI coach</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">AI Fitness Chat</h2>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-6">
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="glass-panel rounded-3xl rounded-bl-md px-4 py-3 text-sm text-slate-600 dark:text-slate-300">
                AROMI is thinking...
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <form onSubmit={handleSubmit} className="border-t border-white/20 p-4 dark:border-white/10">
          <div className="flex items-center gap-3 rounded-3xl border border-white/30 bg-white/65 p-2 dark:border-white/10 dark:bg-slate-900/70">
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask AROMI about travel, recovery, meals, or workouts"
              className="flex-1 bg-transparent px-3 py-2 text-sm outline-none"
            />
            <button type="submit" className="rounded-2xl bg-brand-500 p-3 text-white transition hover:bg-brand-600">
              <SendHorizontal size={18} />
            </button>
          </div>
        </form>
      </section>

      <aside className="space-y-4">
        <div className="glass-panel rounded-3xl p-5">
          <p className="text-sm uppercase tracking-[0.24em] text-accent-600">Suggested prompts</p>
          <div className="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-300">
            <p className="rounded-2xl bg-slate-100/80 px-3 py-3 dark:bg-slate-800/60">I am traveling for 4 days.</p>
            <p className="rounded-2xl bg-slate-100/80 px-3 py-3 dark:bg-slate-800/60">Adjust my meals for fat loss.</p>
            <p className="rounded-2xl bg-slate-100/80 px-3 py-3 dark:bg-slate-800/60">Give me a 20-minute workout.</p>
          </div>
        </div>
        <div className="glass-panel rounded-3xl p-5">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">How AROMI helps</p>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
            It can adapt workouts to limited equipment, create meal swaps, and suggest recovery when fatigue rises.
          </p>
        </div>
      </aside>
    </div>
  );
}

export default AIChat;
