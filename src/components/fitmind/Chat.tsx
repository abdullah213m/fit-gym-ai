import { useRef, useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { Send, Loader2, Sparkles, Volume2, VolumeX, Trash2, Download, Bot } from "lucide-react";
import { streamChat, type ChatMsg, getStoredSettings } from "@/lib/api";
import { toast } from "@/hooks/use-toast";

const CATEGORIZED_SUGGESTIONS = [
  { label: "Arms / Hands", text: "What are the best exercises for big hands, forearms and biceps?" },
  { label: "Abs & Core", text: "Which exercises should I do to get shredded six-pack abs?" },
  { label: "Legs", text: "Give me the best exercises to build thick legs and glutes" },
  { label: "Food / Calories", text: "Can I eat pizza on a cut? How many calories and how much should I eat?" },
  { label: "Plateaus", text: "How do I break a stubborn bench press plateau?" },
  { label: "Pre-Workout", text: "Best pre-workout meal for an intense 7:00 AM session?" },
];

export const Chat = () => {
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = getStoredSettings();
    setVoiceEnabled(!!s.voiceEnabled);
  }, []);

  const speakText = (text: string) => {
    if (!voiceEnabled || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const clean = text.replace(/[#*`_~-]/g, "").slice(0, 300);
    const utterance = new SpeechSynthesisUtterance(clean);
    utterance.rate = 1.05;
    window.speechSynthesis.speak(utterance);
  };

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: ChatMsg = { role: "user", content: text };
    const next: ChatMsg[] = [...messages, userMsg];
    setMessages(next);
    setInput("");
    setLoading(true);

    let acc = "";
    setMessages((m) => [...m, { role: "assistant", content: "" }]);

    try {
      await streamChat({
        messages: next,
        onDelta: (d) => {
          acc += d;
          setMessages((m) => {
            const copy = [...m];
            copy[copy.length - 1] = { role: "assistant", content: acc };
            return copy;
          });
          requestAnimationFrame(() =>
            scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })
          );
        },
      });

      if (voiceEnabled && acc) {
        speakText(acc);
      }
    } catch (e) {
      toast({
        title: "Coach temporary issue",
        description: e instanceof Error ? e.message : "Please try again.",
        variant: "destructive",
      });
      setMessages((m) => m.slice(0, -1));
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setMessages([]);
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    toast({ title: "Chat cleared", description: "Started a fresh coaching session." });
  };

  const handleExport = () => {
    if (messages.length === 0) return;
    const text = messages.map((m) => `${m.role.toUpperCase()}:\n${m.content}\n`).join("\n---\n\n");
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `fitgym-coaching-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: "Exported!", description: "Conversation downloaded as text file." });
  };

  return (
    <section id="chat" className="py-24">
      <div className="container grid lg:grid-cols-12 gap-10 items-start">
        {/* Left Side: Info & Prompts */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
          <span className="font-mono text-xs uppercase tracking-widest text-primary">04 — 24/7 AI Coach Chat</span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-balance">
            Ask about any <em className="not-italic text-primary">muscle or food.</em>
          </h2>
          <p className="text-ink-soft text-sm leading-relaxed">
            Mention any body part (hands, abs, legs) or ask "Can I eat X?" to get exact exercises, sets, reps, calories, and portion advice.
          </p>

          <div className="space-y-2">
            <div className="font-mono text-[11px] uppercase tracking-wider text-ink-soft mb-1">
              Tap to Ask Coach
            </div>
            <div className="flex flex-col gap-2">
              {CATEGORIZED_SUGGESTIONS.map((s) => (
                <button
                  key={s.text}
                  onClick={() => send(s.text)}
                  className="group flex items-center justify-between text-left text-xs rounded-2xl border border-border bg-card p-3 hover:border-primary hover:bg-secondary transition shadow-sm"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-md bg-secondary group-hover:bg-primary/20 text-primary font-bold">
                      {s.label}
                    </span>
                    <span className="text-foreground line-clamp-1">{s.text}</span>
                  </div>
                  <span className="text-primary group-hover:translate-x-1 transition shrink-0 ml-2">→</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Chat Container */}
        <div className="lg:col-span-8 rounded-3xl border border-border bg-card overflow-hidden flex flex-col h-[640px] shadow-[var(--shadow-card)]">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border px-6 py-4 bg-secondary/30">
            <div className="flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-accent" />
              </span>
              <div>
                <div className="font-display font-bold text-sm text-foreground flex items-center gap-1.5">
                  <Bot className="h-4 w-4 text-primary" /> FitGym AI Coach
                </div>
                <div className="font-mono text-[10px] text-ink-soft">Evidence-Based Strength & Nutrition Specialist</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setVoiceEnabled(!voiceEnabled)}
                className={`p-2 rounded-xl border text-xs transition flex items-center gap-1 ${
                  voiceEnabled
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-card text-ink-soft hover:text-foreground"
                }`}
                title={voiceEnabled ? "Voice Output Active" : "Enable Voice Output"}
              >
                {voiceEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              </button>

              {messages.length > 0 && (
                <>
                  <button
                    onClick={handleExport}
                    className="p-2 rounded-xl border border-border bg-card hover:bg-secondary text-ink-soft hover:text-foreground transition"
                    title="Export Chat History"
                  >
                    <Download className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={handleClear}
                    className="p-2 rounded-xl border border-border bg-card hover:bg-destructive/10 text-ink-soft hover:text-destructive transition"
                    title="Clear Conversation"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Messages Feed */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.length === 0 && (
              <div className="h-full grid place-items-center text-center text-ink-soft py-12">
                <div className="max-w-sm space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-secondary mx-auto grid place-items-center text-primary">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <div className="font-display text-xl font-bold text-foreground">Your coach is on standby</div>
                  <p className="text-xs">
                    Try asking: <em>"What exercises for hands and biceps?"</em>, <em>"How to train abs?"</em>, or <em>"Can I eat pizza and how many calories?"</em>
                  </p>
                </div>
              </div>
            )}

            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl p-4 text-sm shadow-sm ${
                    m.role === "user"
                      ? "bg-foreground text-background font-medium rounded-tr-sm"
                      : "bg-secondary/70 text-foreground border border-border/80 rounded-tl-sm"
                  }`}
                >
                  {m.role === "assistant" ? (
                    <article className="prose prose-sm max-w-none prose-p:my-2 prose-headings:my-2 prose-headings:font-display prose-strong:text-primary overflow-x-auto">
                      <ReactMarkdown>{m.content || "…"}</ReactMarkdown>
                    </article>
                  ) : (
                    m.content
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="border-t border-border p-4 flex gap-2 bg-card"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about exercises (e.g. hands, abs, legs) or food (can I eat X?)..."
              className="flex-1 input text-sm"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="grid place-items-center px-5 rounded-xl bg-ember text-primary-foreground disabled:opacity-50 hover:scale-105 shadow-md transition"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
