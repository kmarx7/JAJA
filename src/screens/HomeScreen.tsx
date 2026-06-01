import type { NightJournal, ScreenName, UserSettings } from "../types";
import { Card, PrimaryButton, StatusBanner } from "../components/ui";
import { isAfterTime, timeToMinutes } from "../utils/time";

export function HomeScreen({
  settings,
  sleepModeActive,
  latestJournal,
  onNavigate,
}: {
  settings: UserSettings;
  sleepModeActive: boolean;
  latestJournal: NightJournal | null;
  onNavigate: (screen: ScreenName) => void;
}) {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const bedMinutes = timeToMinutes(settings.bedtime);
  const wakeMinutes = timeToMinutes(settings.wakeTime);
  const isMorningWindow =
    bedMinutes > wakeMinutes
      ? currentMinutes >= wakeMinutes && currentMinutes < bedMinutes
      : currentMinutes >= wakeMinutes;
  const morningPending = isMorningWindow && latestJournal && !latestJournal.morningReportViewed;
  const afterBedtime = isAfterTime(settings.bedtime, now) || sleepModeActive;
  const successDays = 3 + (latestJournal?.success ? 1 : 0);

  return (
    <div className="grid gap-5">
      <header className="pt-2">
        <p className="text-sm font-bold text-mint">오늘은자자</p>
        <h1 className="mt-4 text-[34px] font-bold leading-tight">오늘은 여기까지. 내일 아침에 다시 알려드릴게요.</h1>
      </header>

      {morningPending ? (
        <StatusBanner
          title="어젯밤에 넘겨둔 일이 있어요."
          description="지금 하나만 확인해볼까요?"
          actionLabel="아침 기억 보기"
          onAction={() => onNavigate("morning")}
        />
      ) : sleepModeActive ? (
        <StatusBanner
          title="수면 모드가 자동으로 시작되었습니다."
          description="수면 방해 앱은 내일 아침까지 잠시 멈춰둡니다."
        />
      ) : null}

      <Card>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-night-950/58 p-4">
            <p className="text-xs text-white/48">오늘 취침</p>
            <p className="mt-2 text-2xl font-bold">{settings.bedtime}</p>
          </div>
          <div className="rounded-2xl bg-night-950/58 p-4">
            <p className="text-xs text-white/48">아침 알림</p>
            <p className="mt-2 text-2xl font-bold">{settings.wakeTime}</p>
          </div>
          <div className="rounded-2xl bg-night-950/58 p-4">
            <p className="text-xs text-white/48">자동 수면 모드</p>
            <p className="mt-2 text-lg font-bold text-mint">{settings.autoSleepModeEnabled ? "켜짐" : "꺼짐"}</p>
          </div>
          <div className="rounded-2xl bg-night-950/58 p-4">
            <p className="text-xs text-white/48">연속 성공</p>
            <p className="mt-2 text-lg font-bold">{successDays}일</p>
          </div>
        </div>
      </Card>

      <Card className="bg-lavender/12">
        <p className="text-sm font-bold text-lavender">
          {morningPending
            ? "어젯밤에 넘겨둔 일이 있어요."
            : afterBedtime
              ? "수면 모드가 자동으로 시작되었습니다."
              : `오늘 밤 ${settings.bedtime}에 자동 수면 모드가 시작됩니다.`}
        </p>
        <p className="mt-3 text-sm leading-6 text-white/68">
          어젯밤 예상 절약 시간은 {latestJournal?.estimatedSavedMinutes ?? 42}분입니다.
        </p>
        <div className="mt-5">
          <PrimaryButton onClick={() => onNavigate(morningPending ? "morning" : "routine")}>
            {morningPending ? "아침 기억 보기" : afterBedtime ? "오늘은 여기까지 시작하기" : "오늘 루틴 미리 시작하기"}
          </PrimaryButton>
        </div>
      </Card>

      <Card>
        <div className="mb-4">
          <h2 className="text-lg font-bold">수면 모드 중 열면 멈출 앱</h2>
          <p className="mt-1 text-sm text-white/52">카드를 누르면 mock 차단 화면으로 이동합니다.</p>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {settings.blockedApps.slice(0, 6).map((app) => (
            <button
              key={app}
              type="button"
              onClick={() => onNavigate("block")}
              className="rounded-2xl border border-white/10 bg-white/[0.06] px-2 py-4 text-sm font-bold text-white/82"
            >
              {app}
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}
