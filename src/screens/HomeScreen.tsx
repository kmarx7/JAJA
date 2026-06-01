import type { MonetizationState, NightJournal, ScreenName, UserSettings } from "../types";
import { Card, PrimaryButton, SecondaryButton, StatusBanner } from "../components/ui";
import { calculateCompletionRate, calculateSevenDayStreak, calculateTotalBlockAttempts, calculateTotalSavedMinutes } from "../utils/insights";
import { isAfterTime, timeToMinutes } from "../utils/time";

export function HomeScreen({
  settings,
  sleepModeActive,
  latestJournal,
  journals,
  monetizationState,
  onNavigate,
}: {
  settings: UserSettings;
  sleepModeActive: boolean;
  latestJournal: NightJournal | null;
  journals: NightJournal[];
  monetizationState: MonetizationState;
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
  const successDays = calculateSevenDayStreak(journals);
  const completionRate = calculateCompletionRate(journals);
  const savedMinutes = calculateTotalSavedMinutes(journals);
  const blockAttempts = calculateTotalBlockAttempts(journals);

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
            <p className="mt-2 text-lg font-bold">{successDays}/7일</p>
          </div>
        </div>
      </Card>

      <Card>
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">루틴 성장</h2>
            <p className="mt-1 text-sm text-white/52">결제 전환을 검증할 수 있는 프리미엄 가치 지표입니다.</p>
          </div>
          <button type="button" onClick={() => onNavigate("history")} className="shrink-0 rounded-full bg-white/10 px-3 py-2 text-xs font-bold text-white/72">
            기록
          </button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-2xl bg-night-950/58 p-3 text-center">
            <p className="text-xs text-white/44">완료율</p>
            <p className="mt-2 text-lg font-bold text-mint">{completionRate}%</p>
          </div>
          <div className="rounded-2xl bg-night-950/58 p-3 text-center">
            <p className="text-xs text-white/44">누적 절약</p>
            <p className="mt-2 text-lg font-bold">{savedMinutes}분</p>
          </div>
          <div className="rounded-2xl bg-night-950/58 p-3 text-center">
            <p className="text-xs text-white/44">멈춘 횟수</p>
            <p className="mt-2 text-lg font-bold">{blockAttempts}회</p>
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

      <Card className="border-lavender/18 bg-lavender/10">
        <p className="text-sm font-bold text-lavender">프리미엄 기능 mock</p>
        <h2 className="mt-2 text-xl font-bold">더 단단한 밤 루틴을 준비 중입니다.</h2>
        <div className="mt-4 grid gap-2">
          <SecondaryButton onClick={() => onNavigate("study")} className="py-3 text-sm">
            시험기간 모드
          </SecondaryButton>
          <SecondaryButton onClick={() => onNavigate("promise")} className="py-3 text-sm">
            커플/스터디 수면 약속
          </SecondaryButton>
          <SecondaryButton onClick={() => onNavigate("premium")} className="py-3 text-sm">
            잠긴 프리미엄 화면
          </SecondaryButton>
        </div>
        <button type="button" onClick={() => onNavigate("pricing")} className="mt-4 w-full rounded-2xl bg-mint px-4 py-3 text-sm font-bold text-night-950">
          {monetizationState.premiumInterestRegistered ? "사전예약 완료됨" : "가격 보기"}
        </button>
      </Card>
    </div>
  );
}
