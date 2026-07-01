import { useState } from "react";
import { CheckCircle2, Circle, Heart, Sparkles, Droplet, Plus, Moon, HelpCircle } from "lucide-react";
import { Habit, MoodLog } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface TodayDashboardProps {
  habits: Habit[];
  onToggleHabit: (id: string) => void;
  todayMood: MoodLog | null;
  onNavigateTab: (tab: string) => void;
}

export default function TodayDashboard({
  habits,
  onToggleHabit,
  todayMood,
  onNavigateTab,
}: TodayDashboardProps) {
  const [waterCups, setWaterCups] = useState(3); // default logged water cups
  const [isBreathing, setIsBreathing] = useState(false);
  const [breathStage, setBreathStage] = useState("Tap to Begin");
  const [breathCount, setBreathCount] = useState(4);

  // Take top 3 habits for summary checklist
  const previewHabits = habits.slice(0, 3);

  const handleWaterIncrement = () => {
    if (waterCups < 8) {
      setWaterCups((prev) => prev + 1);
    }
  };

  const startBreathingSession = () => {
    if (isBreathing) return;
    setIsBreathing(true);
    setBreathStage("Inhale...");
    let stage = 0; // 0: inhale, 1: hold, 2: exhale, 3: hold
    let count = 4;

    const timer = setInterval(() => {
      count--;
      setBreathCount(count);

      if (count === 0) {
        stage = (stage + 1) % 4;
        count = 4;
        setBreathCount(count);

        if (stage === 0) setBreathStage("Inhale...");
        else if (stage === 1) setBreathStage("Hold...");
        else if (stage === 2) setBreathStage("Exhale...");
        else if (stage === 3) setBreathStage("Hold...");
      }
    }, 1000);

    // Stop after 16 seconds (one full box breathing loop)
    setTimeout(() => {
      clearInterval(timer);
      setIsBreathing(false);
      setBreathStage("Breath Completed");
      setTimeout(() => setBreathStage("Tap to Begin"), 2000);
    }, 16000);
  };

  return (
    <div className="flex-1 overflow-y-auto px-5 pb-8 space-y-5">
      {/* Dynamic Aura Gradient Bubble Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-white/10 backdrop-blur-2xl border border-white/20 p-5 shadow-lg">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-emerald-500/10 to-pink-500/15 pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-white/60 uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>DAILY AI INSIGHT</span>
          </div>
          <p className="mt-2 text-sm italic font-medium text-white leading-relaxed">
            "Your energy flows where your attention goes. Focus on alignment, not perfection, and trust the compounding nature of small habits."
          </p>
          <div className="mt-3.5 flex items-center justify-between">
            <span className="text-[9px] text-white/40 uppercase font-bold tracking-[0.2em]">AURA INDEX</span>
            <button
              onClick={() => onNavigateTab("coach")}
              className="text-[11px] font-bold text-emerald-400 hover:text-emerald-300 transition flex items-center gap-1 cursor-pointer"
            >
              Get AI Assessment &rarr;
            </button>
          </div>
        </div>
      </div>

      {/* Grid: Mood Summary & Hydration Tracker */}
      <div className="grid grid-cols-2 gap-4">
        {/* Mood Widget */}
        <div
          onClick={() => onNavigateTab("mood")}
          className="rounded-[28px] bg-white/10 backdrop-blur-2xl border border-white/20 p-4.5 shadow flex flex-col justify-between h-36 cursor-pointer hover:border-white/35 hover:bg-white/15 transition-all duration-300 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/30" />
          <div className="relative z-10 flex justify-between items-start">
            <span className="text-[10px] text-white/60 font-bold uppercase tracking-[0.2em]">My Mood</span>
            <span className="text-xs text-emerald-400 group-hover:translate-x-1 transition-transform">&rarr;</span>
          </div>

          <div className="relative z-10 mt-2">
            {todayMood ? (
              <div className="flex items-center gap-2">
                <span className="text-3xl filter drop-shadow">{todayMood.emoji}</span>
                <div>
                  <h3 className="text-sm font-bold text-white">{todayMood.label}</h3>
                  <p className="text-[9px] text-white/50 tracking-wider">LOGGED</p>
                </div>
              </div>
            ) : (
              <div>
                <span className="text-3xl text-emerald-400 block">✦</span>
                <p className="text-xs font-bold text-white mt-1">Check-in Mood</p>
                <p className="text-[9px] text-white/50">Unwind your mind</p>
              </div>
            )}
          </div>
        </div>

        {/* Hydration Widget */}
        <div className="rounded-[28px] bg-white/10 backdrop-blur-2xl border border-white/20 p-4.5 shadow flex flex-col justify-between h-36 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <span className="text-[10px] text-white/60 font-bold uppercase tracking-[0.2em]">Hydration</span>
            <Droplet className="w-4 h-4 text-emerald-400" />
          </div>

          <div className="mt-2">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-extrabold text-white">{waterCups}</span>
              <span className="text-xs text-white/60">/ 8 cups</span>
            </div>
            {/* Water visual progress bar */}
            <div className="flex gap-1 mt-2">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className={`flex-1 h-1.5 rounded-full transition-all duration-300 ${
                    i < waterCups ? "bg-emerald-400 shadow-sm shadow-emerald-400/25" : "bg-white/10"
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            onClick={handleWaterIncrement}
            disabled={waterCups >= 8}
            className="w-full mt-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 disabled:opacity-40 disabled:scale-100 transition-all text-white text-[11px] font-bold flex items-center justify-center gap-1 border border-white/10 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Log Cup
          </button>
        </div>
      </div>

      {/* Widget: Quick Habit Checklist */}
      <div className="rounded-[32px] bg-white/10 backdrop-blur-2xl border border-white/20 p-5 shadow relative">
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex flex-col">
            <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-[0.2em]">TODAY'S MAIN FOCUS</span>
            <h2 className="text-base font-extrabold text-white tracking-tight mt-0.5">Quick Habit Check-In</h2>
          </div>
          <button
            onClick={() => onNavigateTab("habits")}
            className="text-xs font-bold text-white/60 hover:text-white transition cursor-pointer"
          >
            See All &rarr;
          </button>
        </div>

        <div className="space-y-2.5">
          {previewHabits.map((habit) => (
            <div
              key={habit.id}
              onClick={() => onToggleHabit(habit.id)}
              className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <span className="text-base bg-black/40 p-2 rounded-xl border border-white/10">{habit.icon}</span>
                <div>
                  <p className={`text-xs font-bold text-white transition line-clamp-1 ${habit.completed ? "text-white/40 line-through" : ""}`}>
                    {habit.name}
                  </p>
                  <p className="text-[9px] text-white/50 font-mono tracking-wider">STREAK: {habit.streak} DAYS</p>
                </div>
              </div>

              <button className="text-white/40 hover:text-white transition">
                {habit.completed ? (
                  <CheckCircle2 className="w-5.5 h-5.5 text-emerald-400 fill-emerald-500/10" />
                ) : (
                  <Circle className="w-5.5 h-5.5 text-white/20 hover:text-white/40" />
                )}
              </button>
            </div>
          ))}

          {habits.length === 0 && (
            <p className="text-xs text-white/40 text-center py-4">No habits defined yet. Head to Habits Tab!</p>
          )}
        </div>
      </div>

      {/* Box Breathing Micro-Exercise Widget */}
      <div className="rounded-[32px] bg-white/10 backdrop-blur-2xl border border-white/20 p-5 shadow relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/5 to-indigo-500/5 pointer-events-none" />
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-[0.2em]">BOX BREATHING</span>
            <h2 className="text-base font-extrabold text-white tracking-tight mt-0.5">Calm Nervous System</h2>
            <p className="text-[10px] text-white/60 mt-1.5 max-w-[200px] leading-relaxed">
              A rapid 4x4 bio-hack to reduce acute anxiety and increase mental focus.
            </p>
          </div>

          <div className="flex flex-col items-center">
            <button
              onClick={startBreathingSession}
              disabled={isBreathing}
              className={`w-20 h-20 rounded-full flex flex-col items-center justify-center border transition-all duration-500 cursor-pointer ${
                isBreathing
                  ? "bg-emerald-400/20 border-emerald-400/50 scale-105 shadow-lg shadow-emerald-500/20"
                  : "bg-white/5 border-white/20 hover:border-white/40 hover:bg-white/10"
              }`}
            >
              {isBreathing ? (
                <div className="text-center">
                  <p className="text-[10px] text-emerald-300 font-bold uppercase animate-pulse">{breathStage}</p>
                  <p className="text-xl font-extrabold mt-0.5 text-white">{breathCount}s</p>
                </div>
              ) : (
                <div className="text-center">
                  <p className="text-[10px] text-white/60 uppercase font-bold tracking-widest">Start</p>
                  <Moon className="w-4 h-4 text-emerald-400 mx-auto mt-1 animate-bounce" />
                </div>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
