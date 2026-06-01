export type ReleaseMode = "soft" | "normal" | "strict" | "qr";
export type SleepRoutine = "silent" | "breathing_1m" | "music_3m" | "music_5m";
export type ReminderState = "pending" | "done" | "snoozed" | "deleted";
export type ScreenName =
  | "home"
  | "routine"
  | "transition"
  | "block"
  | "morning"
  | "settings"
  | "history"
  | "study"
  | "promise"
  | "pricing"
  | "premium";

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

export type MonetizationState = {
  premiumInterestRegistered: boolean;
  premiumInterestEmail: string;
  selectedPlan: "monthly" | "yearly" | "exam";
  examModeEnabled: boolean;
  examName: string;
  examUntil: string;
  promiseEnabled: boolean;
  promisePartnerName: string;
  promiseType: "friend" | "couple" | "study";
};
