export interface Habit {
  id: string;
  name: string;
  completed: boolean;
  streak: number;
  category: "mind" | "body" | "focus" | "rest";
  icon: string;
  history: string[]; // dates formatted as YYYY-MM-DD
}

export interface MoodType {
  level: number; // 1 to 6
  label: string;
  emoji: string;
  color: string;
  gradient: string;
  description: string;
}

export interface MoodLog {
  id: string;
  date: string; // YYYY-MM-DD
  level: number;
  label: string;
  emoji: string;
  journalText: string;
  color: string;
}

export interface CoachMessage {
  id: string;
  sender: "user" | "coach";
  text: string;
  timestamp: string;
}

export interface DailyInsight {
  assessment: string;
  mindfulnessPrompt: string;
  coachAdvice: string;
  aestheticQuote: string;
  moodColorGradient: string;
}
