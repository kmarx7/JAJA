import type { NightJournal } from "../types";

function uniqueSuccessDates(journals: NightJournal[]) {
  return Array.from(new Set(journals.filter((journal) => journal.success).map((journal) => journal.date))).sort();
}

function addDays(date: Date, days: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function toDateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function calculateSevenDayStreak(journals: NightJournal[]) {
  const dates = new Set(uniqueSuccessDates(journals));
  let streak = 0;
  let cursor = new Date();

  for (let i = 0; i < 7; i += 1) {
    if (dates.has(toDateKey(cursor))) {
      streak += 1;
      cursor = addDays(cursor, -1);
      continue;
    }
    break;
  }

  return streak;
}

export function calculateCompletionRate(journals: NightJournal[]) {
  const reminders = journals.flatMap((journal) => journal.tomorrowReminders).filter((reminder) => reminder.status !== "deleted");
  if (!reminders.length) return 0;
  const done = reminders.filter((reminder) => reminder.status === "done").length;
  return Math.round((done / reminders.length) * 100);
}

export function calculateTotalSavedMinutes(journals: NightJournal[]) {
  return journals.reduce((total, journal) => total + journal.estimatedSavedMinutes, 0);
}

export function calculateTotalBlockAttempts(journals: NightJournal[]) {
  return journals.reduce((total, journal) => total + journal.blockAttempts, 0);
}
