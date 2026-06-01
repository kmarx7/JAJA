import { useEffect, useState } from "react";
import { getLatestJournal, updateNightJournal } from "../utils/storage";
import type { UserSettings } from "../types";
import { Card, PrimaryButton, SecondaryButton, TextInput } from "../components/ui";

export function MockBlockScreen({
  settings,
  onBackToRoutine,
  onHome,
  onChanged,
}: {
  settings: UserSettings;
  onBackToRoutine: () => void;
  onHome: () => void;
  onChanged: () => void;
}) {
  const [adding, setAdding] = useState(false);
  const [friction, setFriction] = useState(false);
  const [text, setText] = useState("");
  const [reason, setReason] = useState("");
  const [countdown, setCountdown] = useState(10);
  const latest = getLatestJournal();
  const canAdd = (latest?.tomorrowReminders.filter((item) => item.status !== "deleted").length ?? 0) < 3;

  useEffect(() => {
    if (!friction || countdown <= 0) return;
    const timer = window.setTimeout(() => setCountdown((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [friction, countdown]);

  const addReminder = () => {
    if (!latest || !text.trim() || !canAdd) return;
    updateNightJournal(latest.id, (journal) => ({
      ...journal,
      tomorrowReminders: [
        ...journal.tomorrowReminders,
        { id: crypto.randomUUID(), text: text.trim(), status: "pending" as const },
      ].slice(0, 3),
    }));
    setText("");
    setAdding(false);
    onChanged();
  };

  const release = () => {
    if (latest) {
      updateNightJournal(latest.id, (journal) => ({
        ...journal,
        blockAttempts: journal.blockAttempts + 1,
      }));
    }
    onChanged();
    onHome();
  };

  if (friction) {
    return (
      <div className="grid gap-5">
        <header className="pt-2">
          <p className="text-sm font-bold text-lavender">해제 확인</p>
          <h1 className="mt-3 text-3xl font-bold">정말 지금 열어야 하나요?</h1>
          <p className="mt-3 text-sm leading-6 text-white/64">지금 해결하지 않아도 되는 일이라면 아침 기억에 맡겨두세요.</p>
        </header>
        <Card className="grid gap-4">
          <TextInput value={reason} onChange={setReason} placeholder="해제 이유를 짧게 적어주세요." rows={3} />
          <div className="rounded-2xl bg-night-950/60 p-4 text-center">
            <p className="text-sm text-white/52">잠시 멈추는 시간</p>
            <p className="mt-1 text-4xl font-bold tabular-nums text-mint">{countdown}</p>
          </div>
          <PrimaryButton disabled={countdown > 0 || !reason.trim()} onClick={release}>
            해제하기
          </PrimaryButton>
          <SecondaryButton onClick={() => setFriction(false)}>수면 모드로 돌아가기</SecondaryButton>
        </Card>
      </div>
    );
  }

  return (
    <div className="grid gap-5">
      <header className="pt-2">
        <p className="text-sm font-bold text-mint">자동 수면 모드</p>
        <h1 className="mt-3 text-3xl font-bold">지금은 자동 수면 모드입니다.</h1>
        <p className="mt-3 text-sm leading-6 text-white/64">수면 방해 앱은 내일 아침까지 잠시 멈춰두었습니다.</p>
      </header>

      <Card>
        <h2 className="text-lg font-bold">잠시 멈춘 앱</h2>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {settings.blockedApps.map((app) => (
            <div key={app} className="rounded-2xl bg-night-950/58 px-2 py-4 text-center text-sm font-bold text-white/82">
              {app}
            </div>
          ))}
        </div>
      </Card>

      {adding ? (
        <Card className="grid gap-4">
          <h2 className="text-lg font-bold">아침에 다시 기억할 일을 적어두세요.</h2>
          {!canAdd ? <p className="text-sm text-lavender">아침 기억은 최대 3개까지 맡길 수 있습니다.</p> : null}
          <TextInput value={text} onChange={setText} placeholder="내일 아침에 다시 볼 일" />
          <PrimaryButton disabled={!text.trim() || !canAdd} onClick={addReminder}>
            저장하기
          </PrimaryButton>
        </Card>
      ) : null}

      <div className="grid gap-3">
        <SecondaryButton onClick={onBackToRoutine}>하루 마감 루틴으로 돌아가기</SecondaryButton>
        <SecondaryButton onClick={() => setAdding(true)}>내일 아침 기억에 추가하기</SecondaryButton>
        <button type="button" onClick={() => setFriction(true)} className="py-3 text-sm font-bold text-white/46">
          정말 해제하기
        </button>
      </div>
    </div>
  );
}
