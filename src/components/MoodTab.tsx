import { useState } from "react";
import { BookOpen, Sparkles, Smile, History, Plus } from "lucide-react";
import { MoodLog, MoodType } from "../types";
import { motion } from "motion/react";

interface MoodTabProps {
  moodLogs: MoodLog[];
  onAddMoodLog: (level: number, label: string, emoji: string, journalText: string, color: string) => void;
  todayMood: MoodLog | null;
}

const MOODS: MoodType[] = [
  { level: 1, label: "Vibrant", emoji: "⚡", color: "text-amber-300", gradient: "from-amber-500/20 to-orange-500/10 border-amber-500/30", description: "Incredible vitality, highly passionate" },
  { level: 2, label: "Serene", emoji: "🍃", color: "text-emerald-300", gradient: "from-emerald-500/20 to-teal-500/10 border-emerald-500/30", description: "Deep presence, mental stillness" },
  { level: 3, label: "Focused", emoji: "🎯", color: "text-indigo-300", gradient: "from-indigo-500/20 to-blue-500/10 border-indigo-500/30", description: "Strong cognitive flow, flow state" },
  { level: 4, label: "Anxious", emoji: "🌊", color: "text-purple-300", gradient: "from-purple-500/20 to-pink-500/10 border-purple-500/30", description: "Overthinking, somatic tension" },
  { level: 5, label: "Exhausted", emoji: "💤", color: "text-sky-300", gradient: "from-sky-500/20 to-slate-500/10 border-sky-500/30", description: "Low batteries, needs restoration" },
  { level: 6, label: "Grateful", emoji: "🌸", color: "text-rose-300", gradient: "from-rose-500/20 to-purple-500/10 border-rose-500/30", description: "Warm connection, appreciative" },
];

export default function MoodTab({ moodLogs, onAddMoodLog, todayMood }: MoodTabProps) {
  const [selectedMood, setSelectedMood] = useState<MoodType>(MOODS[1]); // Serene default
  const [journalText, setJournalText] = useState("");
  const [isLoggedToday, setIsLoggedToday] = useState(!!todayMood);

  const handleLogMood = () => {
    onAddMoodLog(
      selectedMood.level,
      selectedMood.label,
      selectedMood.emoji,
      journalText,
      selectedMood.color
    );
    setJournalText("");
    setIsLoggedToday(true);
  };

  return (
    <div className="flex-1 overflow-y-auto px-5 pb-8 space-y-5">
      {/* Active Mood Check-In Widget */}
      {!isLoggedToday ? (
        <div className="space-y-4">
          <div className="flex flex-col">
            <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-[0.2em]">EMOTIONAL FLOW</span>
            <h2 className="text-base font-extrabold text-white tracking-tight mt-0.5">How is your aura today?</h2>
          </div>

          {/* Grid of Mood Option Cards */}
          <div className="grid grid-cols-2 gap-3">
            {MOODS.map((mood) => (
              <div
                key={mood.level}
                onClick={() => setSelectedMood(mood)}
                className={`p-3.5 rounded-[24px] backdrop-blur-2xl border cursor-pointer transition-all flex flex-col justify-between h-24 relative overflow-hidden group ${
                  selectedMood.level === mood.level
                    ? `border-white ring-1 ring-white bg-white/20`
                    : `border-white/10 hover:border-white/25 bg-white/5`
                }`}
              >
                {/* Background soft glow gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${mood.gradient} opacity-20`} />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="text-2xl filter drop-shadow group-hover:scale-110 transition-transform">{mood.emoji}</span>
                  <span className={`text-xs font-bold ${mood.color}`}>{mood.label}</span>
                </div>

                <p className="relative z-10 text-[9px] text-white/60 font-bold uppercase tracking-wider mt-1 line-clamp-1">
                  {mood.description}
                </p>
              </div>
            ))}
          </div>

          {/* Mini Journal Text Input */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
              <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/60 block">
                Journal Reflection (Optional)
              </label>
            </div>
            <textarea
              rows={3}
              placeholder="Reflect on your emotional triggers, achievements, or anything on your mind today..."
              value={journalText}
              onChange={(e) => setJournalText(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl glass-input text-xs text-white placeholder-white/30 focus:border-emerald-400 transition-all resize-none shadow-inner"
            />
          </div>

          {/* Submit Log */}
          <button
            onClick={handleLogMood}
            className="w-full py-3.5 bg-white text-black hover:bg-emerald-400 font-bold rounded-2xl shadow-lg text-sm uppercase tracking-widest transition-colors cursor-pointer"
          >
            Save Daily Mindset Log
          </button>
        </div>
      ) : (
        /* Logged State Celebration Screen */
        <div className="text-center py-6 space-y-4">
          <div className="relative inline-block">
            <div className="absolute inset-0 w-16 h-16 rounded-full bg-emerald-500/20 blur-md animate-ping" />
            <span className="text-5xl filter drop-shadow block relative">
              {todayMood ? todayMood.emoji : selectedMood.emoji}
            </span>
          </div>

          <div className="space-y-1">
            <h3 className="text-lg font-extrabold text-white tracking-tight">Mindset Logged Successfully!</h3>
            <p className="text-xs text-white/60 max-w-[280px] mx-auto leading-relaxed">
              Your mindset state is synchronized. Head to the **Coach** tab to let Aura provide custom psychology reframing insights.
            </p>
          </div>

          <div className="p-4.5 rounded-[28px] bg-white/10 backdrop-blur-2xl border border-emerald-400/35 max-w-sm mx-auto text-left">
            <h4 className="text-xs font-bold text-emerald-400 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              Logged Aura: {todayMood ? todayMood.label : selectedMood.label}
            </h4>
            <p className="text-[11px] text-white/80 mt-1.5 italic leading-relaxed">
              "{todayMood?.journalText || "Logged without comment today. Quiet presence is a profound practice."}"
            </p>
          </div>

          <button
            onClick={() => setIsLoggedToday(false)}
            className="text-xs text-white/50 hover:text-white font-bold underline transition cursor-pointer"
          >
            Log Another Mindset State
          </button>
        </div>
      )}

      {/* Historical Mindset Log Section */}
      <div className="space-y-3.5">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-white/60" />
          <h2 className="text-[10px] font-bold text-white/60 uppercase tracking-[0.2em]">Past Mindset Journal Logs</h2>
        </div>

        <div className="space-y-2.5">
          {moodLogs.map((log) => (
            <div key={log.id} className="p-3.5 rounded-2xl bg-white/5 backdrop-blur-2xl border border-white/10 flex gap-3.5 items-start">
              <span className="text-2xl filter drop-shadow shrink-0 bg-black/40 p-2 rounded-xl border border-white/10">{log.emoji}</span>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-white">{log.label} Mindset</h4>
                  <span className="text-[10px] text-white/40 font-mono font-bold">{log.date}</span>
                </div>
                {log.journalText ? (
                  <p className="text-[11px] text-white/70 leading-relaxed italic">"{log.journalText}"</p>
                ) : (
                  <p className="text-[10px] text-white/40 italic">No notes written for this reflection.</p>
                )}
              </div>
            </div>
          ))}

          {moodLogs.length === 0 && (
            <p className="text-xs text-white/40 text-center py-6">Your mindset history log is empty.</p>
          )}
        </div>
      </div>
    </div>
  );
}
