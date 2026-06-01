import type { AppState, MonetizationState, ReleaseMode, SleepRoutine, UserSettings } from "./types";

export const STORAGE_KEYS = {
  settings: "ojaja_user_settings",
  journals: "ojaja_night_journals",
  appState: "ojaja_app_state",
  monetization: "ojaja_monetization_state",
} as const;

export const DEFAULT_SETTINGS: UserSettings = {
  bedtime: "23:30",
  wakeTime: "07:30",
  blockedApps: ["YouTube", "Instagram", "웹툰"],
  releaseMode: "normal",
  sleepRoutine: "music_3m",
  autoSleepModeEnabled: true,
  morningReminderEnabled: true,
};

export const DEFAULT_APP_STATE: AppState = {
  currentScreen: "home",
  sleepModeActive: false,
  onboardingCompleted: false,
};

export const DEFAULT_MONETIZATION_STATE: MonetizationState = {
  premiumInterestRegistered: false,
  premiumInterestEmail: "",
  selectedPlan: "monthly",
  examModeEnabled: false,
  examName: "",
  examUntil: "",
  promiseEnabled: false,
  promisePartnerName: "",
  promiseType: "study",
};

export const BLOCKABLE_APPS = [
  "YouTube",
  "Instagram",
  "TikTok",
  "웹툰",
  "브라우저",
  "커뮤니티",
  "게임",
  "쇼핑",
  "기타",
];

export const RELEASE_MODE_LABELS: Record<ReleaseMode, string> = {
  soft: "부드럽게",
  normal: "일반",
  strict: "강하게",
  qr: "QR 해제 mock",
};

export const SLEEP_ROUTINE_LABELS: Record<SleepRoutine, string> = {
  silent: "무음",
  breathing_1m: "1분 호흡",
  music_3m: "3분 음악",
  music_5m: "5분 음악",
};

export const SLEEP_ROUTINE_SECONDS: Record<SleepRoutine, number> = {
  silent: 30,
  breathing_1m: 60,
  music_3m: 180,
  music_5m: 300,
};
