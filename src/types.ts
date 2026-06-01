export type ReleaseMode = "soft" | "normal" | "strict" | "qr";
export type SleepRoutine = "silent" | "breathing_1m" | "music_3m" | "music_5m";
export type ReminderState = "pending" | "done" | "snoozed" | "deleted";
export type ScreenName =
  | "home"
  | "routine"
  | "transition"
  | "block"
  | "morning"
  | "settings";

export type UserSettings = {
  bedtime: string;
  wakeTime: string;
  blockedApps: string[];
  releaseMode: ReleaseMode;
  sleepRoutine: SleepRoutine;
  autoSleepModeEnabled: boolean;
  morningReminderEnabled: boolean;
};

export type ReminderStatus = {
  id: string;
  text: string;
  status: ReminderState;
};

export type NightJournal = {
  id: string;
  date: string;
  mood: string;
  completedThing: string;
  tomorrowReminders: ReminderStatus[];
  firstAction: string;
  startedAt: string;
  blockAttempts: number;
  estimatedSavedMinutes: number;
  success: boolean;
  morningReportViewed: boolean;
};

export type AppState = {
  currentScreen: ScreenName;
  sleepModeActive: boolean;
  onboardingCompleted: boolean;
};
