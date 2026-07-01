import { Sparkles, Calendar, Zap } from "lucide-react";

interface AuraHeaderProps {
  currentStreak: number;
  completedCount: number;
  totalCount: number;
}

export default function AuraHeader({ currentStreak, completedCount, totalCount }: AuraHeaderProps) {
  const getGreeting = () => {
    const hr = new Date().getHours();
    if (hr < 12) return "Good Morning";
    if (hr < 17) return "Good Afternoon";
    if (hr < 21) return "Good Evening";
    return "Rest Well";
  };

  const getSubGreeting = () => {
    const hr = new Date().getHours();
    if (hr < 12) return "Step into clarity and presence.";
    if (hr < 17) return "Keep flowing toward your focus.";
    if (hr < 21) return "Reflect on today's alignment.";
    return "Prepare your mind for deep restoration.";
  };

  const formattedDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="pt-6 pb-4 px-5 bg-black/10 backdrop-blur-md border-b border-white/5 flex flex-col shrink-0">
      {/* Date and Streak Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-white/60 text-[10px] font-bold uppercase tracking-[0.2em] font-mono">
          <Calendar className="w-3.5 h-3.5 text-emerald-400" />
          <span>{formattedDate}</span>
        </div>

        {/* Streak Pill */}
        <div className="flex items-center gap-1 bg-white/10 border border-white/20 px-2.5 py-1 rounded-full text-[11px] font-bold text-white">
          <Zap className="w-3.5 h-3.5 fill-emerald-400 text-emerald-400 animate-pulse" />
          <span>{currentStreak} Day Streak</span>
        </div>
      </div>

      {/* Main Greeting */}
      <div className="mt-3 flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white font-display">
            {getGreeting()}
          </h1>
          <p className="text-xs text-white/60 mt-0.5 font-medium leading-relaxed">
            {getSubGreeting()}
          </p>
        </div>

        {/* Aesthetic Glowing Aura Badge */}
        <div className="relative flex items-center justify-center">
          <div className="w-11 h-11 rounded-full border border-white/20 p-0.5">
            <div className="w-full h-full rounded-full bg-gradient-to-tr from-indigo-500 to-emerald-400 flex items-center justify-center text-xs font-black text-black shadow-lg">
              {percent}%
            </div>
          </div>
        </div>
      </div>

      {/* Mini Progress Indicator */}
      <div className="mt-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-3">
        <div className="flex items-center justify-between text-[11px] text-white/60">
          <span className="font-bold flex items-center gap-1 tracking-wider">
            <Sparkles className="w-3 h-3 text-emerald-400" />
            AURA WELLNESS SCORE
          </span>
          <span className="font-mono text-white/80 font-bold">{completedCount}/{totalCount} Done</span>
        </div>
        <div className="w-full bg-black/40 rounded-full h-1.5 mt-2 overflow-hidden border border-white/5">
          <div
            className="bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 h-full transition-all duration-500 ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
