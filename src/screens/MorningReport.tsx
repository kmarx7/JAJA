import { useEffect, useState } from "react";
import type { NightJournal } from "../types";
import { getLatestJournal, updateNightJournal } from "../utils/storage";
import { formatKoreanDateTime } from "../utils/time";
import { Card } from "../components/ui";
import { ReminderList } from "../components/ReminderList";

export function MorningReport({ onChanged }: { onChanged: () => void }) {
  const [journal, setJournal] = useState<NightJournal | null>(() => getLatestJournal());
  const [toast, setToast] = useState("");

  useEffect(() => {
    const latest = getLatestJournal();
    if (!latest) return;
    const updated = updateNightJournal(latest.id, (item) => ({ ...item, morningReportViewed: true }));
    setJournal(updated);
    onChanged();
  }, [onChanged]);

  const updateReminder = (id: string, status: "done" | "snoozed" | "deleted") => {
    if (!journal) return;
    const updated = updateNightJournal(journal.id, (item) => ({
      ...item,
      tomorrowReminders: item.tomorrowReminders.map((reminder) =>
        reminder.id === id ? { ...reminder, status } : reminder,
      ),
    }));
    setJournal(updated);
    onChanged();
    if (status === "snoozed") {
      setToast("10분 뒤 다시 보기로 표시했습니다.");
      window.setTimeout(() => setToast(""), 2200);
    }
  };

  if (!journal) {
    return (
      <div className="grid gap-5">
        <header className="pt-2">
          <p className="text-sm font-bold text-mint">아침 기억</p>
          <h1 className="mt-3 text-3xl font-bold">아직 남겨둔 일이 없습니다.</h1>
        </header>
        <Card>
          <p className="text-sm leading-6 text-white/66">오늘 밤 하루 마감 루틴에서 내일 아침 기억할 일을 맡겨둘 수 있습니다.</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="grid gap-5">
      <header className="pt-2">
        <p className="text-sm font-bold text-mint">아침 기억</p>
        <h1 className="mt-3 text-3xl font-bold">어제의 내가 오늘의 나에게 남긴 일입니다.</h1>
      </header>

      {toast ? <div className="rounded-2xl bg-mint px-4 py-3 text-sm font-bold text-night-950">{toast}</div> : null}

      <Card>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-night-950/58 p-4">
            <p className="text-xs text-white/48">시작 시간</p>
            <p className="mt-2 text-sm font-bold leading-5">{formatKoreanDateTime(journal.startedAt)}</p>
          </div>
          <div className="rounded-2xl bg-night-950/58 p-4">
            <p className="text-xs text-white/48">예상 절약</p>
            <p className="mt-2 text-2xl font-bold">{journal.estimatedSavedMinutes}분</p>
          </div>
          <div className="rounded-2xl bg-night-950/58 p-4">
            <p className="text-xs text-white/48">차단 시도</p>
            <p className="mt-2 text-2xl font-bold">{journal.blockAttempts}회</p>
          </div>
          <div className="rounded-2xl bg-night-950/58 p-4">
            <p className="text-xs text-white/48">첫 행동</p>
            <p className="mt-2 text-sm font-bold leading-5">{journal.firstAction || "하나만 확인하기"}</p>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="mb-4 text-lg font-bold">어젯밤에 남긴 기억</h2>
        <ReminderList
          reminders={journal.tomorrowReminders}
          onDone={(id) => updateReminder(id, "done")}
          onSnooze={(id) => updateReminder(id, "snoozed")}
          onDelete={(id) => updateReminder(id, "deleted")}
        />
      </Card>
    </div>
  );
}
