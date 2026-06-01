import type { NightJournal } from "../types";
import { Card } from "../components/ui";
import { calculateCompletionRate, calculateSevenDayStreak, calculateTotalSavedMinutes } from "../utils/insights";
import { formatKoreanDateTime } from "../utils/time";

export function HistoryScreen({ journals }: { journals: NightJournal[] }) {
  const sorted = [...journals].reverse();
  const streak = calculateSevenDayStreak(journals);
  const completionRate = calculateCompletionRate(journals);
  const savedMinutes = calculateTotalSavedMinutes(journals);

  return (
    <div className="grid gap-5">
      <header className="pt-2">
        <p className="text-sm font-bold text-mint">히스토리</p>
        <h1 className="mt-3 text-3xl font-bold">밤을 내려놓은 기록입니다.</h1>
      </header>

      <Card>
        <div className="grid grid-cols-3 gap-2">
          <Metric label="7일 루틴" value={`${streak}/7`} />
          <Metric label="완료율" value={`${completionRate}%`} />
          <Metric label="절약" value={`${savedMinutes}분`} />
        </div>
      </Card>

      <div className="grid gap-3">
        {sorted.length ? (
          sorted.map((journal) => (
            <Card key={journal.id} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-white">{journal.date}</p>
                  <p className="mt-1 text-xs text-white/48">{formatKoreanDateTime(journal.startedAt)}</p>
                </div>
                <span className="rounded-full bg-mint/14 px-3 py-1 text-xs font-bold text-mint">
                  {journal.estimatedSavedMinutes}분
                </span>
              </div>
              <p className="mt-4 text-sm leading-6 text-white/70">끝낸 일: {journal.completedThing}</p>
              <p className="mt-2 text-sm leading-6 text-white/58">첫 행동: {journal.firstAction || "하나만 확인하기"}</p>
              <p className="mt-2 text-xs text-white/42">차단 시도 {journal.blockAttempts}회</p>
            </Card>
          ))
        ) : (
          <Card>
            <p className="text-sm leading-6 text-white/64">아직 기록이 없습니다. 오늘 밤 루틴을 마치면 이곳에 쌓입니다.</p>
          </Card>
        )}
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-night-950/58 p-3 text-center">
      <p className="text-xs text-white/46">{label}</p>
      <p className="mt-2 text-lg font-bold text-white">{value}</p>
    </div>
  );
}
