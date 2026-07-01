import { useState, useEffect, useRef } from "react";
import { Sparkles, Send, Brain, Bot, HelpCircle, Loader2, Compass, MessageCircle, RefreshCw } from "lucide-react";
import { Habit, MoodLog, CoachMessage, DailyInsight } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface CoachTabProps {
  habits: Habit[];
  todayMood: MoodLog | null;
  insight: DailyInsight | null;
  onSetInsight: (insight: DailyInsight) => void;
  chatHistory: CoachMessage[];
  onAddChatMessage: (sender: "user" | "coach", text: string) => void;
}

const REASSURING_MESSAGES = [
  "Reviewing your habits of today...",
  "Translating mental check-ins to psychology insights...",
  "Formulating a tailored evening mindfulness exercise...",
  "Aligning tomorrow's habit recommendations...",
  "Polishing your custom philosophical Quote..."
];

const SUGGESTED_PROMPTS = [
  "5-Min Stress Reframing",
  "Design a Morning Routine",
  "How to avoid evening screens?",
  "Overcoming procrastination"
];

export default function CoachTab({
  habits,
  todayMood,
  insight,
  onSetInsight,
  chatHistory,
  onAddChatMessage,
}: CoachTabProps) {
  const [loadingInsight, setLoadingInsight] = useState(false);
  const [loadingChat, setLoadingChat] = useState(false);
  const [reassuringTextIndex, setReassuringTextIndex] = useState(0);
  const [inputMessage, setInputMessage] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Rotate loading text
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loadingInsight) {
      interval = setInterval(() => {
        setReassuringTextIndex((prev) => (prev + 1) % REASSURING_MESSAGES.length);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [loadingInsight]);

  // Scroll chat to bottom when messages update
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  const generateDailyInsight = async () => {
    setLoadingInsight(true);
    setReassuringTextIndex(0);

    try {
      const response = await fetch("/api/coach/insight", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          habits,
          mood: todayMood ? `${todayMood.emoji} ${todayMood.label}` : "Not logged",
          journalText: todayMood?.journalText || "",
          timestamp: new Date().toDateString(),
        }),
      });

      const data = await response.json();
      if (response.ok && data.assessment) {
        onSetInsight(data);
      } else {
        throw new Error(data.message || "Failed to generate AI analysis.");
      }
    } catch (err: any) {
      alert(`Could not synthesize insight: ${err.message || err}`);
    } finally {
      setLoadingInsight(false);
    }
  };

  const handleSendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    onAddChatMessage("user", trimmed);
    setInputMessage("");
    setLoadingChat(true);

    try {
      const updatedHistory = [
        ...chatHistory,
        { id: "temp", sender: "user", text: trimmed, timestamp: new Date().toISOString() }
      ];

      const response = await fetch("/api/coach/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedHistory,
          currentContext: {
            habitsCount: habits.length,
            completedHabits: habits.filter(h => h.completed).length,
            todayMood: todayMood ? todayMood.label : "None",
          }
        }),
      });

      const data = await response.json();
      if (response.ok && data.reply) {
        onAddChatMessage("coach", data.reply);
      } else {
        throw new Error(data.message || "No response received");
      }
    } catch (err: any) {
      onAddChatMessage("coach", `I had a brief disconnect with the mind space. ${err.message || err}. Let's try again!`);
    } finally {
      setLoadingChat(false);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto px-5 pb-8 space-y-6 flex flex-col relative">
      {/* Top Section: Daily AI Insight Builder */}
      <div className="space-y-3 shrink-0">
        <div className="flex flex-col">
          <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-[0.2em]">COACH SECTOR</span>
          <h2 className="text-base font-extrabold text-white tracking-tight mt-0.5">Mindset Coach & Synthesis</h2>
        </div>

        {loadingInsight ? (
          /* Sleek Reassuring Loading Widget */
          <div className="rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 p-8 flex flex-col items-center justify-center text-center space-y-4 animate-pulse relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 via-emerald-500/10 to-pink-500/10" />
            <Loader2 className="w-8 h-8 text-emerald-400 animate-spin" />
            <div className="space-y-1 relative z-10">
              <p className="text-[10px] font-bold text-white/60 uppercase tracking-[0.2em] font-mono">AURA SYNAPSE FLOWING</p>
              <p className="text-sm font-semibold text-white">{REASSURING_MESSAGES[reassuringTextIndex]}</p>
            </div>
          </div>
        ) : insight ? (
          /* Beautifully Rendered Premium AI Daily Insight Card */
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 p-5 shadow-xl relative overflow-hidden space-y-4.5"
          >
            {/* Ambient Back Glow mapped to current aura color */}
            <div className={`absolute -right-20 -top-20 w-44 h-44 rounded-full bg-gradient-to-br ${insight.moodColorGradient || "from-indigo-400 to-emerald-600"} opacity-20 blur-2xl pointer-events-none`} />

            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Brain className="w-4 h-4 text-emerald-400" />
                <span className="text-[10px] font-bold text-white/60 uppercase tracking-[0.2em] font-mono">Aura AI Today Assessment</span>
              </div>
              <button
                onClick={generateDailyInsight}
                className="text-[10px] uppercase font-bold text-white/50 hover:text-white flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" /> Re-Sync
              </button>
            </div>

            {/* Quote of the Day */}
            <div className="relative z-10 pl-3.5 border-l-2 border-emerald-400/50 py-0.5">
              <p className="text-xs italic text-white leading-relaxed font-medium">
                "{insight.aestheticQuote}"
              </p>
            </div>

            {/* Assessment Breakdown */}
            <div className="relative z-10 space-y-3.5 pt-1">
              <div className="space-y-1">
                <h4 className="text-[10px] uppercase font-bold tracking-[0.2em] text-emerald-400 flex items-center gap-1">
                  <Compass className="w-3 h-3" />
                  Insight Analysis
                </h4>
                <p className="text-xs text-white/80 leading-relaxed">
                  {insight.assessment}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3.5 pt-1">
                <div className="bg-black/30 border border-white/10 p-3 rounded-2xl space-y-1">
                  <h5 className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider font-mono">Coaching Advice</h5>
                  <p className="text-[10px] text-white/80 leading-relaxed font-medium">{insight.coachAdvice}</p>
                </div>
                <div className="bg-black/30 border border-white/10 p-3 rounded-2xl space-y-1">
                  <h5 className="text-[10px] font-bold text-pink-300 uppercase tracking-wider font-mono">Mindfulness Challenge</h5>
                  <p className="text-[10px] text-white/80 leading-relaxed font-medium">{insight.mindfulnessPrompt}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          /* Prompt state to ask for insight */
          <div className="rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 p-6 flex flex-col items-center text-center space-y-3.5 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 via-emerald-500/10 to-transparent pointer-events-none" />
            <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" />
            </div>
            <div className="space-y-1 max-w-[260px]">
              <h3 className="text-[10px] font-bold text-white uppercase tracking-[0.2em] font-mono">Synthesize Daily Aura Insight</h3>
              <p className="text-[10px] text-white/60 leading-relaxed">
                Compile your completed habits and logged emotional state to generate a full mindfulness report.
              </p>
            </div>
            <button
              onClick={generateDailyInsight}
              className="px-6 py-2.5 bg-white text-black hover:bg-emerald-400 transition-colors rounded-full text-xs font-bold uppercase tracking-widest cursor-pointer flex items-center gap-1 shadow-lg"
            >
              ✦ Ask Aura Coach
            </button>
          </div>
        )}
      </div>

      {/* Chat conversation area */}
      <div className="flex-1 flex flex-col bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl overflow-hidden min-h-[350px]">
        {/* Chat Title bar */}
        <div className="px-4 py-3 border-b border-white/15 bg-black/30 flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
            <Bot className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-white">Live Mindset Reflection</h3>
            <p className="text-[9px] text-white/50 flex items-center gap-1 font-bold tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Active with Gemini
            </p>
          </div>
        </div>

        {/* Message Feed */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs">
          {chatHistory.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-2 py-10">
              <MessageCircle className="w-8 h-8 text-white/20" />
              <p className="text-white/50 text-[11px] font-medium max-w-[200px] leading-relaxed">
                Ask Aura questions about building habits, mindfulness routines, or re-framing mental blocks.
              </p>
            </div>
          )}

          {chatHistory.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col max-w-[80%] ${
                m.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
              }`}
            >
              <div
                className={`p-3 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                  m.sender === "user"
                    ? "bg-white text-black font-semibold rounded-tr-sm shadow-md"
                    : "bg-white/5 text-white border border-white/10 rounded-tl-sm shadow-sm"
                }`}
              >
                {m.text}
              </div>
              <span className="text-[9px] text-white/40 font-mono mt-1 px-1 font-bold">
                {new Date(m.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </span>
            </div>
          ))}

          {loadingChat && (
            <div className="flex items-center gap-1.5 mr-auto max-w-[80%] bg-white/5 border border-white/10 p-3 rounded-2xl rounded-tl-sm">
              <Loader2 className="w-3.5 h-3.5 text-emerald-400 animate-spin" />
              <span className="text-[10px] text-white/60 font-bold">Aura is formulating guidance...</span>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Suggested Quick Triggers */}
        {chatHistory.length === 0 && (
          <div className="px-4 py-2 flex gap-1.5 overflow-x-auto scrollbar-none select-none shrink-0 border-t border-white/15 bg-black/20">
            {SUGGESTED_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                onClick={() => handleSendMessage(prompt)}
                className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-white/70 hover:text-white hover:border-white/30 hover:bg-white/10 cursor-pointer transition whitespace-nowrap"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {/* Input Message Bar */}
        <div className="p-3 bg-black/30 border-t border-white/15 flex gap-2 items-center">
          <input
            type="text"
            placeholder="Talk with your mindset coach..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSendMessage(inputMessage);
            }}
            className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/12 focus:border-emerald-400 outline-none text-xs text-white placeholder-white/30"
          />
          <button
            onClick={() => handleSendMessage(inputMessage)}
            disabled={!inputMessage.trim() || loadingChat}
            className="w-9 h-9 rounded-xl bg-emerald-400 hover:bg-emerald-300 disabled:opacity-40 text-black flex items-center justify-center transition cursor-pointer shrink-0 shadow-lg"
          >
            <Send className="w-4 h-4 stroke-[2]" />
          </button>
        </div>
      </div>
    </div>
  );
}
