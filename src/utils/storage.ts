import { DEFAULT_APP_STATE, DEFAULT_MONETIZATION_STATE, DEFAULT_SETTINGS, STORAGE_KEYS } from "../constants";
import type { AppState, MonetizationState, NightJournal, ReminderStatus, UserSettings } from "../types";

const canUseStorage = () => typeof window !== "undefined" && Boolean(window.localStorage);

function readJson<T>(key: string, fallback: T): T {
  if (!canUseStorage()) return fallback;

  try {
    const raw = window.localStorage.getItem(key);
    return raw ? ({ ...fallback, ...JSON.parse(raw) } as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function getUserSettings(): UserSettings {
  return readJson<UserSettings>(STORAGE_KEYS.settings, DEFAULT_SETTINGS);
}

export function saveUserSettings(settings: UserSettings) {
  writeJson(STORAGE_KEYS.settings, settings);
}

export function getNightJournals(): NightJournal[] {
  if (!canUseStorage()) return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.journals);
    const journals = raw ? (JSON.parse(raw) as NightJournal[]) : [];
    return Array.isArray(journals) ? journals : [];
  } catch {
    return [];
  }
}

export function saveNightJournals(journals: NightJournal[]) {
  writeJson(STORAGE_KEYS.journals, journals);
}

export function getLatestJournal(): NightJournal | null {
  const journals = getNightJournals();
  return journals.length ? journals[journals.length - 1] : null;
}

export function createNightJournal(input: {
  mood: string;
  completedThing: string;
  tomorrowReminders: string[];
  firstAction: string;
}): NightJournal {
  const now = new Date();
  const journal: NightJournal = {
    id: crypto.randomUUID(),
    date: now.toISOString().slice(0, 10),
    mood: input.mood,
    completedThing: input.completedThing,
    tomorrowReminders: input.tomorrowReminders
      .filter((text) => text.trim().length > 0)
      .slice(0, 3)
      .map<ReminderStatus>((text) => ({
        id: crypto.randomUUID(),
        text: text.trim(),
        status: "pending",
      })),
    firstAction: input.firstAction.trim(),
    startedAt: now.toISOString(),
    blockAttempts: 0,
    estimatedSavedMinutes: Math.floor(Math.random() * 31) + 30,
    success: true,
    morningReportViewed: false,
  };

  const journals = getNightJournals();
  saveNightJournals([...journals, journal]);
  return journal;
}

export function updateNightJournal(id: string, updater: (journal: NightJournal) => NightJournal) {
  const journals = getNightJournals();
  const next = journals.map((journal) => (journal.id === id ? updater(journal) : journal));
  saveNightJournals(next);
  return next.find((journal) => journal.id === id) ?? null;
}

export function getAppState(): AppState {
  return readJson<AppState>(STORAGE_KEYS.appState, DEFAULT_APP_STATE);
}

export function saveAppState(appState: AppState) {
  writeJson(STORAGE_KEYS.appState, appState);
}

export function getMonetizationState(): MonetizationState {
  return readJson<MonetizationState>(STORAGE_KEYS.monetization, DEFAULT_MONETIZATION_STATE);
}

export function saveMonetizationState(state: MonetizationState) {
  writeJson(STORAGE_KEYS.monetization, state);
}

export function resetAllData() {
  if (!canUseStorage()) return;
  window.localStorage.clear();
}
