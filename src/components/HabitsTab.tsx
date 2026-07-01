import React, { useState } from "react";
import { Plus, X, Search, CheckCircle2, Circle, Flame, Sparkles, Filter } from "lucide-react";
import { Habit } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface HabitsTabProps {
  habits: Habit[];
  onToggleHabit: (id: string) => void;
  onAddHabit: (name: string, category: "mind" | "body" | "focus" | "rest", icon: string) => void;
}

const CATEGORIES = [
  { id: "all", label: "All Habits" },
  { id: "mind", label: "Mind" },
  { id: "body", label: "Body" },
  { id: "focus", label: "Focus" },
  { id: "rest", label: "Rest" },
];

const PRESET_ICONS = ["🧘", "💧", "📚", "🏃", "🥗", "⏰", "📵", "🛌", "🍵", "📝"];

export default function HabitsTab({ habits, onToggleHabit, onAddHabit }: HabitsTabProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [showAddModal, setShowAddModal] = useState(false);
  const [newHabitName, setNewHabitName] = useState("");
  const [newCategory, setNewCategory] = useState<"mind" | "body" | "focus" | "rest">("mind");
  const [newIcon, setNewIcon] = useState("🧘");

  const filteredHabits = habits.filter((habit) => {
    if (activeCategory === "all") return true;
    return habit.category === activeCategory;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHabitName.trim()) return;
    onAddHabit(newHabitName, newCategory, newIcon);
    setNewHabitName("");
    setShowAddModal(false);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "mind":
        return "text-indigo-400 bg-indigo-500/10 border-indigo-500/20";
      case "body":
        return "text-sky-400 bg-sky-500/10 border-sky-500/20";
      case "focus":
        return "text-amber-400 bg-amber-500/10 border-amber-500/20";
      case "rest":
        return "text-rose-400 bg-rose-500/10 border-rose-500/20";
      default:
        return "text-slate-400 bg-slate-500/10 border-slate-500/20";
    }
  };

  return (
    <div className="flex-1 overflow-y-auto px-5 pb-8 flex flex-col relative">
      {/* Category Horizontal Filter Pill Selector */}
      <div className="flex items-center gap-1.5 overflow-x-auto py-2 mb-3.5 select-none shrink-0 scrollbar-none">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border cursor-pointer transition-all ${
              activeCategory === cat.id
                ? "bg-white text-black border-white shadow-lg"
                : "bg-white/10 text-white/60 border-white/10 hover:text-white hover:bg-white/15"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Habits Checklist Section */}
      <div className="space-y-3 flex-1">
        {filteredHabits.map((habit) => (
          <motion.div
            key={habit.id}
            layout
            onClick={() => onToggleHabit(habit.id)}
            className={`flex items-center justify-between p-4 rounded-[24px] backdrop-blur-2xl cursor-pointer transition-all duration-300 ${
              habit.completed
                ? "border-emerald-400/45 bg-emerald-500/10 shadow-sm shadow-emerald-500/5"
                : "border-white/15 bg-white/10 hover:bg-white/15 hover:border-white/25"
            }`}
          >
            <div className="flex items-center gap-3.5">
              {/* Dynamic Icon with category badge */}
              <div className="relative">
                <span className="text-xl bg-black/40 p-2.5 rounded-2xl border border-white/10 block shadow-inner">
                  {habit.icon}
                </span>
                <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 border border-[#050505]" />
              </div>

              <div>
                <h3
                  className={`text-sm font-bold transition-all ${
                    habit.completed ? "text-white/40 line-through" : "text-white"
                  }`}
                >
                  {habit.name}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className={`text-[9px] px-1.5 py-0.5 rounded-md font-bold uppercase tracking-[0.2em] border ${getCategoryColor(
                      habit.category
                    )}`}
                  >
                    {habit.category}
                  </span>
                  <span className="flex items-center gap-0.5 text-xs text-emerald-400 font-bold font-mono">
                    <Flame className="w-3.5 h-3.5 fill-emerald-400/10" />
                    {habit.streak}d streak
                  </span>
                </div>
              </div>
            </div>

            {/* Tap Action */}
            <button className="text-white/40 hover:text-white transition cursor-pointer">
              {habit.completed ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-400 fill-emerald-500/10" />
              ) : (
                <Circle className="w-6 h-6 text-white/20 hover:text-white/40" />
              )}
            </button>
          </motion.div>
        ))}

        {filteredHabits.length === 0 && (
          <div className="text-center py-16">
            <p className="text-white/40 text-sm">No habits in this category today.</p>
            <p className="text-white/30 text-xs mt-1">Build alignment by adding custom routines.</p>
          </div>
        )}
      </div>

      {/* Floating Action Button (FAB) for Custom Habits */}
      <button
        onClick={() => setShowAddModal(true)}
        className="fixed bottom-24 right-9 w-12 h-12 rounded-full bg-emerald-400 hover:bg-emerald-300 active:scale-95 text-black flex items-center justify-center shadow-xl shadow-emerald-500/20 cursor-pointer border-4 border-[#050505] z-30 transition-transform duration-200"
        id="add-habit-fab"
      >
        <Plus className="w-5 h-5 stroke-[2.5]" />
      </button>

      {/* Custom iOS Add Habit Overlay Dialog Sheet */}
      <AnimatePresence>
        {showAddModal && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md z-40 flex items-end">
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-full bg-[#050505]/95 backdrop-blur-3xl rounded-t-[32px] p-6 border-t border-white/20 shadow-2xl flex flex-col space-y-4"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
                  <h2 className="text-base font-extrabold text-white tracking-tight">Create Custom Habit</h2>
                </div>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/60 hover:text-white transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Input Name */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/60 block">
                    Habit Routine Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Cold Plunge, Gratitude Journal, Limit Screen Time"
                    value={newHabitName}
                    onChange={(e) => setNewHabitName(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl glass-input text-sm text-white placeholder-white/30 focus:border-emerald-400 transition-all shadow-inner"
                  />
                </div>

                {/* Grid Category Selection */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/60 block">
                    Wellness Area
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {(["mind", "body", "focus", "rest"] as const).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setNewCategory(cat)}
                        className={`py-2 rounded-xl text-xs font-bold capitalize border cursor-pointer transition-all ${
                          newCategory === cat
                            ? "bg-white text-black border-white shadow-md"
                            : "bg-white/10 text-white/60 border-white/10 hover:text-white hover:bg-white/15"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Icon Selection */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/60 block">
                    Select Avatar Icon
                  </label>
                  <div className="flex items-center gap-1.5 overflow-x-auto py-1 scrollbar-none">
                    {PRESET_ICONS.map((ic) => (
                      <button
                        key={ic}
                        type="button"
                        onClick={() => setNewIcon(ic)}
                        className={`text-xl p-2 rounded-xl transition cursor-pointer ${
                          newIcon === ic
                            ? "bg-white/20 border-2 border-emerald-400 scale-105"
                            : "bg-white/5 hover:bg-white/10 border border-transparent"
                        }`}
                      >
                        {ic}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Action button */}
                <button
                  type="submit"
                  className="w-full py-3.5 bg-white text-black hover:bg-emerald-400 font-bold rounded-2xl shadow-lg text-sm uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Add Routine to Checklist
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
