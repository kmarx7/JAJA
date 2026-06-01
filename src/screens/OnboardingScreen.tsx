import { useState } from "react";
import { BLOCKABLE_APPS, RELEASE_MODE_LABELS, SLEEP_ROUTINE_LABELS } from "../constants";
import type { ReleaseMode, SleepRoutine, UserSettings } from "../types";
import { AppBlockSelector } from "../components/AppBlockSelector";
import { BedtimeSetup } from "../components/BedtimeSetup";
import { Card, ChipSelector, PrimaryButton, ProgressStepper } from "../components/ui";

export function OnboardingScreen({
  initialSettings,
  onComplete,
}: {
  initialSettings: UserSettings;
  onComplete: (settings: UserSettings) => void;
}) {
  const [step, setStep] = useState(0);
  const [settings, setSettings] = useState<UserSettings>(initialSettings);
  const total = 5;

  const next = () => {
    if (step < total - 1) setStep(step + 1);
    else onComplete(settings);
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[430px] flex-col px-5 py-7 text-white">
      <div className="mb-8">
        <p className="text-sm font-bold text-mint">오늘은자자</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight">밤에는 내려놓고, 아침에는 다시 기억하세요.</h1>
        <p className="mt-4 text-base leading-7 text-white/68">오늘은 여기까지. 내일 아침에 다시 알려드릴게요.</p>
      </div>

      <ProgressStepper current={step} total={total} />

      <Card className="mt-6">
        {step === 0 && (
          <div className="grid gap-5">
            <h2 className="text-2xl font-bold">밤에 무엇 때문에 늦게 자나요?</h2>
            <ChipSelector
              multi
              options={BLOCKABLE_APPS.map((app) => ({ value: app, label: app }))}
              selected={settings.blockedApps}
              onChange={(value) => setSettings({ ...settings, blockedApps: Array.isArray(value) ? value : [value] })}
            />
          </div>
        )}

        {step === 1 && (
          <div className="grid gap-5">
            <h2 className="text-2xl font-bold">몇 시부터 수면 모드를 시작할까요?</h2>
            <BedtimeSetup
              mode="bedtime"
              bedtime={settings.bedtime}
              wakeTime={settings.wakeTime}
              onBedtimeChange={(bedtime) => setSettings({ ...settings, bedtime })}
              onWakeTimeChange={(wakeTime) => setSettings({ ...settings, wakeTime })}
            />
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-5">
            <h2 className="text-2xl font-bold">아침에는 몇 시에 다시 알려드릴까요?</h2>
            <BedtimeSetup
              mode="wake"
              bedtime={settings.bedtime}
              wakeTime={settings.wakeTime}
              onBedtimeChange={(bedtime) => setSettings({ ...settings, bedtime })}
              onWakeTimeChange={(wakeTime) => setSettings({ ...settings, wakeTime })}
            />
          </div>
        )}

        {step === 3 && (
          <div className="grid gap-5">
            <h2 className="text-2xl font-bold">해제 난이도를 선택하세요.</h2>
            <ChipSelector
              options={Object.entries(RELEASE_MODE_LABELS).map(([value, label]) => ({ value: value as ReleaseMode, label }))}
              selected={settings.releaseMode}
              onChange={(value) => setSettings({ ...settings, releaseMode: value as ReleaseMode })}
            />
          </div>
        )}

        {step === 4 && (
          <div className="grid gap-5">
            <h2 className="text-2xl font-bold">수면 전환 방식을 선택하세요.</h2>
            <ChipSelector
              options={Object.entries(SLEEP_ROUTINE_LABELS).map(([value, label]) => ({ value: value as SleepRoutine, label }))}
              selected={settings.sleepRoutine}
              onChange={(value) => setSettings({ ...settings, sleepRoutine: value as SleepRoutine })}
            />
          </div>
        )}
      </Card>

      <div className="mt-auto grid gap-3 pt-8">
        <PrimaryButton onClick={next}>{step === total - 1 ? "오늘은자자 시작하기" : "다음"}</PrimaryButton>
        {step > 0 ? (
          <button type="button" onClick={() => setStep(step - 1)} className="py-2 text-sm font-semibold text-white/52">
            이전
          </button>
        ) : null}
      </div>
    </main>
  );
}
