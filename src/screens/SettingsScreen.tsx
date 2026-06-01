import { RELEASE_MODE_LABELS, SLEEP_ROUTINE_LABELS } from "../constants";
import type { ReleaseMode, SleepRoutine, UserSettings } from "../types";
import { AppBlockSelector } from "../components/AppBlockSelector";
import { BedtimeSetup } from "../components/BedtimeSetup";
import { Card, ChipSelector, PrimaryButton } from "../components/ui";

export function SettingsScreen({
  settings,
  onChange,
  onReset,
}: {
  settings: UserSettings;
  onChange: (settings: UserSettings) => void;
  onReset: () => void;
}) {
  return (
    <div className="grid gap-5">
      <header className="pt-2">
        <p className="text-sm font-bold text-mint">설정</p>
        <h1 className="mt-3 text-3xl font-bold">밤 루틴을 조정하세요.</h1>
      </header>

      <Card className="grid gap-4">
        <h2 className="text-lg font-bold">시간</h2>
        <BedtimeSetup
          mode="both"
          bedtime={settings.bedtime}
          wakeTime={settings.wakeTime}
          onBedtimeChange={(bedtime) => onChange({ ...settings, bedtime })}
          onWakeTimeChange={(wakeTime) => onChange({ ...settings, wakeTime })}
        />
      </Card>

      <Card className="grid gap-4">
        <h2 className="text-lg font-bold">알림과 자동 모드</h2>
        <ToggleRow
          label="자동 수면 모드"
          checked={settings.autoSleepModeEnabled}
          onChange={(value) => onChange({ ...settings, autoSleepModeEnabled: value })}
        />
        <ToggleRow
          label="아침 기억 알림"
          checked={settings.morningReminderEnabled}
          onChange={(value) => onChange({ ...settings, morningReminderEnabled: value })}
        />
      </Card>

      <Card className="grid gap-4">
        <h2 className="text-lg font-bold">차단 앱</h2>
        <AppBlockSelector selected={settings.blockedApps} onChange={(blockedApps) => onChange({ ...settings, blockedApps })} />
      </Card>

      <Card className="grid gap-4">
        <h2 className="text-lg font-bold">수면 전환 루틴</h2>
        <ChipSelector
          options={Object.entries(SLEEP_ROUTINE_LABELS).map(([value, label]) => ({ value: value as SleepRoutine, label }))}
          selected={settings.sleepRoutine}
          onChange={(value) => onChange({ ...settings, sleepRoutine: value as SleepRoutine })}
        />
      </Card>

      <Card className="grid gap-4">
        <h2 className="text-lg font-bold">해제 난이도</h2>
        <ChipSelector
          options={Object.entries(RELEASE_MODE_LABELS).map(([value, label]) => ({ value: value as ReleaseMode, label }))}
          selected={settings.releaseMode}
          onChange={(value) => onChange({ ...settings, releaseMode: value as ReleaseMode })}
        />
      </Card>

      <Card className="grid gap-4">
        <h2 className="text-lg font-bold">개인정보 안내</h2>
        <p className="text-sm leading-6 text-white/66">이 MVP에서는 모든 기록이 브라우저 localStorage에만 저장됩니다.</p>
        <p className="text-sm leading-6 text-white/66">서버 전송, 회원가입, 외부 API 연동은 없습니다.</p>
      </Card>

      <Card className="grid gap-4 border-lavender/20">
        <h2 className="text-lg font-bold">데이터 초기화</h2>
        <p className="text-sm leading-6 text-white/58">온보딩, 설정, 밤 기록을 모두 지우고 처음 화면으로 돌아갑니다.</p>
        <PrimaryButton onClick={onReset} className="bg-white text-night-950">
          데이터 초기화
        </PrimaryButton>
      </Card>
    </div>
  );
}

function ToggleRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex items-center justify-between rounded-2xl bg-night-950/58 p-4 text-left"
    >
      <span className="font-semibold text-white/82">{label}</span>
      <span className={`h-7 w-12 rounded-full p-1 transition ${checked ? "bg-mint" : "bg-white/16"}`}>
        <span className={`block h-5 w-5 rounded-full bg-night-950 transition ${checked ? "translate-x-5" : ""}`} />
      </span>
    </button>
  );
}
