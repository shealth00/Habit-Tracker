import { useState, useEffect } from "react";
import { Compass, ListTodo, Smile, Brain, Sparkles, Heart } from "lucide-react";
import SimulatorFrame from "./components/SimulatorFrame";
import AuraHeader from "./components/AuraHeader";
import TodayDashboard from "./components/TodayDashboard";
import HabitsTab from "./components/HabitsTab";
import MoodTab from "./components/MoodTab";
import CoachTab from "./components/CoachTab";
import { Habit, MoodLog, CoachMessage, DailyInsight } from "./types";

// Default preset habits to populate the workspace out of the box
const DEFAULT_HABITS: Habit[] = [
  { id: "1", name: "10-Min Box Breathing", completed: false, streak: 3, category: "mind", icon: "🧘", history: [] },
  { id: "2", name: "Hydrate (8 Cups)", completed: false, streak: 5, category: "body", icon: "💧", history: [] },
  { id: "3", name: "Read 10 Pages", completed: false, streak: 2, category: "focus", icon: "📚", history: [] },
  { id: "4", name: "Screen-Free Wind Down", completed: false, streak: 6, category: "rest", icon: "📵", history: [] },
  { id: "5", name: "30-Min Cardio / Flow", completed: false, streak: 1, category: "body", icon: "🏃", history: [] },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("today");

  // Load state from local storage or defaults
  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem("aura_habits");
    return saved ? JSON.parse(saved) : DEFAULT_HABITS;
  });

  const [moodLogs, setMoodLogs] = useState<MoodLog[]>(() => {
    const saved = localStorage.getItem("aura_mood_logs");
    return saved ? JSON.parse(saved) : [];
  });

  const [todayMood, setTodayMood] = useState<MoodLog | null>(() => {
    const saved = localStorage.getItem("aura_today_mood");
    return saved ? JSON.parse(saved) : null;
  });

  const [dailyInsight, setDailyInsight] = useState<DailyInsight | null>(() => {
    const saved = localStorage.getItem("aura_daily_insight");
    return saved ? JSON.parse(saved) : null;
  });

  const [chatHistory, setChatHistory] = useState<CoachMessage[]>(() => {
    const saved = localStorage.getItem("aura_chat_history");
    return saved ? JSON.parse(saved) : [];
  });

  // Keep state persisted
  useEffect(() => {
    localStorage.setItem("aura_habits", JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem("aura_mood_logs", JSON.stringify(moodLogs));
  }, [moodLogs]);

  useEffect(() => {
    localStorage.setItem("aura_today_mood", JSON.stringify(todayMood));
  }, [todayMood]);

  useEffect(() => {
    localStorage.setItem("aura_daily_insight", JSON.stringify(dailyInsight));
  }, [dailyInsight]);

  useEffect(() => {
    localStorage.setItem("aura_chat_history", JSON.stringify(chatHistory));
  }, [chatHistory]);

  // Habit interactions
  const handleToggleHabit = (id: string) => {
    setHabits((prevHabits) =>
      prevHabits.map((h) => {
        if (h.id === id) {
          const isCompleting = !h.completed;
          return {
            ...h,
            completed: isCompleting,
            streak: isCompleting ? h.streak + 1 : Math.max(0, h.streak - 1),
          };
        }
        return h;
      })
    );
  };

  const handleAddHabit = (name: string, category: "mind" | "body" | "focus" | "rest", icon: string) => {
    const newHabit: Habit = {
      id: Date.now().toString(),
      name,
      completed: false,
      streak: 0,
      category,
      icon,
      history: [],
    };
    setHabits((prev) => [...prev, newHabit]);
  };

  // Mood Journal interactions
  const handleAddMoodLog = (
    level: number,
    label: string,
    emoji: string,
    journalText: string,
    color: string
  ) => {
    const todayStr = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    const newLog: MoodLog = {
      id: Date.now().toString(),
      date: todayStr,
      level,
      label,
      emoji,
      journalText,
      color,
    };

    setMoodLogs((prev) => [newLog, ...prev]);
    setTodayMood(newLog);
  };

  const handleAddChatMessage = (sender: "user" | "coach", text: string) => {
    const newMessage: CoachMessage = {
      id: Date.now().toString(),
      sender,
      text,
      timestamp: new Date().toISOString(),
    };
    setChatHistory((prev) => [...prev, newMessage]);
  };

  // Summarize counts for Header Score Bar
  const completedCount = habits.filter((h) => h.completed).length;
  const totalCount = habits.length;
  // Use longest active streak to show off in Header
  const currentStreak = habits.length > 0 ? Math.max(...habits.map((h) => h.streak)) : 0;

  return (
    <SimulatorFrame>
      <div className="w-full h-full flex flex-col relative bg-transparent text-white overflow-hidden">
        {/* iOS Top Header Section */}
        <AuraHeader
          currentStreak={currentStreak}
          completedCount={completedCount}
          totalCount={totalCount}
        />

        {/* Dynamic Screen/View Portals */}
        <div className="flex-1 overflow-hidden flex flex-col pt-1">
          {activeTab === "today" && (
            <TodayDashboard
              habits={habits}
              onToggleHabit={handleToggleHabit}
              todayMood={todayMood}
              onNavigateTab={setActiveTab}
            />
          )}

          {activeTab === "habits" && (
            <HabitsTab
              habits={habits}
              onToggleHabit={handleToggleHabit}
              onAddHabit={handleAddHabit}
            />
          )}

          {activeTab === "mood" && (
            <MoodTab
              moodLogs={moodLogs}
              onAddMoodLog={handleAddMoodLog}
              todayMood={todayMood}
            />
          )}

          {activeTab === "coach" && (
            <CoachTab
              habits={habits}
              todayMood={todayMood}
              insight={dailyInsight}
              onSetInsight={setDailyInsight}
              chatHistory={chatHistory}
              onAddChatMessage={handleAddChatMessage}
            />
          )}
        </div>

        {/* Floating iOS Tab Navigation Bar */}
        <div className="h-[74px] shrink-0 border-t border-white/5 bg-black/20 backdrop-blur-3xl px-6 flex items-center justify-between z-30 select-none">
          {/* Today tab */}
          <button
            onClick={() => setActiveTab("today")}
            className={`flex flex-col items-center gap-1.5 cursor-pointer transition ${
              activeTab === "today" ? "text-emerald-400 font-bold" : "text-white/40 hover:text-white/80"
            }`}
            id="tab-today"
          >
            <Compass className={`w-5 h-5 ${activeTab === "today" ? "stroke-[2.5]" : ""}`} />
            <span className="text-[10px] uppercase font-bold tracking-wider">Today</span>
          </button>

          {/* Habits Tab */}
          <button
            onClick={() => setActiveTab("habits")}
            className={`flex flex-col items-center gap-1.5 cursor-pointer transition ${
              activeTab === "habits" ? "text-emerald-400 font-bold" : "text-white/40 hover:text-white/80"
            }`}
            id="tab-habits"
          >
            <ListTodo className={`w-5 h-5 ${activeTab === "habits" ? "stroke-[2.5]" : ""}`} />
            <span className="text-[10px] uppercase font-bold tracking-wider">Routines</span>
          </button>

          {/* Mood Tab */}
          <button
            onClick={() => setActiveTab("mood")}
            className={`flex flex-col items-center gap-1.5 cursor-pointer transition ${
              activeTab === "mood" ? "text-emerald-400 font-bold" : "text-white/40 hover:text-white/80"
            }`}
            id="tab-mood"
          >
            <Smile className={`w-5 h-5 ${activeTab === "mood" ? "stroke-[2.5]" : ""}`} />
            <span className="text-[10px] uppercase font-bold tracking-wider">Journal</span>
          </button>

          {/* Coach Tab */}
          <button
            onClick={() => setActiveTab("coach")}
            className={`flex flex-col items-center gap-1.5 cursor-pointer transition relative ${
              activeTab === "coach" ? "text-emerald-400 font-bold" : "text-white/40 hover:text-white/80"
            }`}
            id="tab-coach"
          >
            <Brain className={`w-5 h-5 ${activeTab === "coach" ? "stroke-[2.5]" : ""}`} />
            <span className="text-[10px] uppercase font-bold tracking-wider flex items-center gap-0.5">
              Coach
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping absolute top-0.5 right-1.5" />
            </span>
          </button>
        </div>
      </div>
    </SimulatorFrame>
  );
}
