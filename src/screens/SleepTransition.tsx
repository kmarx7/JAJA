import { useEffect, useState } from "react";
import { SLEEP_ROUTINE_LABELS, SLEEP_ROUTINE_SECONDS } from "../constants";
import type { UserSettings } from "../types";
import { Card, SecondaryButton, TimerDisplay } from "../components/ui";
import { formatTimer } from "../utils/time";

export function SleepTransition({
  settings,
  onFinish,
}: {
  settings: UserSettings;
  onFinish: () => void;
}) {
  const total = SLEEP_ROUTINE_SECONDS[settings.sleepRoutine];
  const [left, setLeft] = useState(total);

  useEffect(() => {
    setLeft(total);
  }, [total]);

  useEffect(() => {
    if (left <= 0) {
      onFinish();
      return;
    }
    const timer = window.setTimeout(() => setLeft((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [left, onFinish]);

  const progress = ((total - left) / total) * 100;

  return (
    <div className="grid min-h-[calc(100vh-8rem)] content-center gap-8">
      <div className="text-center">
        <p className="text-sm font-bold text-mint">{SLEEP_ROUTINE_LABELS[settings.sleepRoutine]}</p>
        <h1 className="mt-3 text-3xl font-bold">화면을 내려놓아 주세요.</h1>
        <p className="mt-3 text-sm leading-6 text-white/62">수면 방해 앱은 내일 아침까지 잠시 멈춥니다.</p>
      </div>
      <TimerDisplay value={formatTimer(left)} progress={progress} />
      <Card className="text-center">
        <p className="text-sm text-white/66">
          {settings.sleepRoutine === "silent" ? "조용한 전환 시간입니다." : "잔잔한 음악이 재생 중입니다."}
        </p>
      </Card>
      <SecondaryButton onClick={onFinish} className="py-3 text-sm">
        지금 수면 모드로 이동
      </SecondaryButton>
    </div>
  );
}
