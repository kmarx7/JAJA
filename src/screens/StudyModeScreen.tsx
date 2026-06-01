import type { MonetizationState } from "../types";
import { Card, PrimaryButton, SecondaryButton, TextInput } from "../components/ui";

export function StudyModeScreen({
  state,
  onChange,
  onPricing,
}: {
  state: MonetizationState;
  onChange: (state: MonetizationState) => void;
  onPricing: () => void;
}) {
  return (
    <div className="grid gap-5">
      <header className="pt-2">
        <p className="text-sm font-bold text-mint">시험기간 모드</p>
        <h1 className="mt-3 text-3xl font-bold">밤의 미련을 아침 계획으로 넘깁니다.</h1>
        <p className="mt-3 text-sm leading-6 text-white/62">시험 전까지 같은 취침 루틴과 첫 행동을 반복하는 프리미엄 mock 기능입니다.</p>
      </header>

      <Card className="grid gap-4">
        <label className="grid gap-2 text-sm font-semibold text-white/72">
          시험 또는 목표 이름
          <TextInput value={state.examName} onChange={(examName) => onChange({ ...state, examName })} placeholder="중간고사, 자격증 시험" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-white/72">
          목표 날짜
          <TextInput value={state.examUntil} onChange={(examUntil) => onChange({ ...state, examUntil })} type="date" />
        </label>
        <PrimaryButton onClick={() => onChange({ ...state, examModeEnabled: !state.examModeEnabled })}>
          {state.examModeEnabled ? "시험기간 모드 끄기" : "시험기간 모드 켜기"}
        </PrimaryButton>
      </Card>

      <Card className="grid gap-3">
        <h2 className="text-lg font-bold">프리미엄에서 열릴 기능</h2>
        <p className="text-sm leading-6 text-white/64">시험 D-day 루틴, 밤 차단 강도 상향, 아침 첫 행동 반복, 주간 리포트를 제공합니다.</p>
        <SecondaryButton onClick={onPricing}>가격 보기</SecondaryButton>
      </Card>
    </div>
  );
}
