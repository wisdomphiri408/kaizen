// Kaizen sample data module
// Copy this file into your Expo project's src/data/kaizen.ts
// This is local mock data (not a network API). Edit the sample values as you build.

export type HabitCategory = "Mindfulness" | "Movement" | "Learning";
export type PracticeStatus = "completed" | "in-progress" | "upcoming";

export interface UserProfile {
  id: string;
  name: string;
  greetingName: string;
  avatar: number;
  currentStreak: number;
  longestStreak: number;
  weeklyGoal: number;
}

export interface Habit {
  id: string;
  title: string;
  description: string;
  category: HabitCategory;
  icon: string;
  durationMinutes: number;
  completionRate: number;
  color: string;
}

export interface PracticeItem {
  id: string;
  habitId: string;
  title: string;
  durationMinutes: number;
  status: PracticeStatus;
  scheduledTime: string;
}

export interface DailyProgress {
  day: string;
  date: string;
  completed: number;
  goal: number;
}

export const user: UserProfile = {
  id: "user-001",
  name: "Floch Foster",
  greetingName: "Floch",
  // Replace with a local asset or a placeholder image URL if desired.
  avatar: require("@/assets/images/floch.jpg"),
  currentStreak: 7,
  longestStreak: 14,
  weeklyGoal: 5,

};

export const habits: Habit[] = [
  {
    id: "habit-stretch",
    title: "Morning stretch",
    description: "Start the day with a little movement.",
    category: "Movement",
    icon: "body",
    durationMinutes: 10,
    completionRate: 82,
    color: "#B8D879",
  },
  {
    id: "habit-reading",
    title: "Read 10 pages",
    description: "Make steady progress, one page at a time.",
    category: "Learning",
    icon: "book-outline",
    durationMinutes: 15,
    completionRate: 64,
    color: "#8BC49A",
  },
  {
    id: "habit-spanish",
    title: "Practice Spanish",
    description: "A short daily practice adds up.",
    category: "Learning",
    icon: "chatbubble-ellipses-outline",
    durationMinutes: 20,
    completionRate: 51,
    color: "#D6C98A",
  },
];

export const todayPractice: PracticeItem[] = [
  {
    id: "practice-stretch-today",
    habitId: "habit-stretch",
    title: "Morning stretch",
    durationMinutes: 10,
    status: "completed",
    scheduledTime: "07:30",
  },
  {
    id: "practice-reading-today",
    habitId: "habit-reading",
    title: "Read 10 pages",
    durationMinutes: 15,
    status: "in-progress",
    scheduledTime: "12:30",
  },
  {
    id: "practice-spanish-today",
    habitId: "habit-spanish",
    title: "Practice Spanish",
    durationMinutes: 20,
    status: "upcoming",
    scheduledTime: "18:00",
  },
];

// Example weekly chart data, oldest day first. Values are sample data.
export const weeklyProgress: DailyProgress[] = [
  { day: "Mon", date: "2026-11-23", completed: 2, goal: 3 },
  { day: "Tue", date: "2026-11-24", completed: 3, goal: 3 },
  { day: "Wed", date: "2026-11-25", completed: 1, goal: 3 },
  { day: "Thu", date: "2026-11-26", completed: 2, goal: 3 },
  { day: "Fri", date: "2026-11-27", completed: 3, goal: 3 },
  { day: "Sat", date: "2026-11-28", completed: 0, goal: 2 },
  { day: "Sun", date: "2026-11-29", completed: 0, goal: 2 },
];

// Small helpers make the mock data feel API-like without requiring a server.
export function getHabitById(habitId: string): Habit | undefined {
  return habits.find((habit) => habit.id === habitId);
}

export function getTodaySummary() {
  const completed = todayPractice.filter((item) => item.status === "completed").length;
  return {
    completed,
    total: todayPractice.length,
    minutesPlanned: todayPractice.reduce((total, item) => total + item.durationMinutes, 0),
  };
}

export function getWeeklyCompletedCount(): number {
  return weeklyProgress.reduce((total, day) => total + day.completed, 0);
}
