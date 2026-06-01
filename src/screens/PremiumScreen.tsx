import type { MonetizationState, ScreenName } from "../types";
import { Card, PrimaryButton, SecondaryButton } from "../components/ui";

export function PremiumScreen({
  state,
  onNavigate,
}: {
  state: MonetizationState;
  onNavigate: (screen: ScreenName) => void;
}) {
  return (
    <div className="grid gap-5">
      <header className="pt-2">
        <p className="text-sm font-bold text-lavender">프리미엄 mock</p>
        <h1 className="mt-3 text-3xl font-bold">더 오래 머물게 하지 않고, 더 쉽게 내려놓게 합니다.</h1>
      </header>

      <Card className="grid gap-4 border-lavender/24 bg-lavender/10">
        <div className="rounded-3xl bg-night-950/70 p-5">
          <p className="text-sm font-bold text-lavender">잠긴 기능</p>
          <h2 className="mt-3 text-2xl font-bold">고급 수면 전환 루틴</h2>
          <p className="mt-3 text-sm leading-6 text-white/62">실제 결제 없이 프리미엄 가치를 검증하기 위한 잠금 화면입니다.</p>
        </div>
        <PrimaryButton onClick={() => onNavigate("pricing")}>
          프리미엄 사전예약 보기
        </PrimaryButton>
      </Card>

      <Card>
        <h2 className="text-lg font-bold">관심 등록 상태</h2>
        <p className="mt-2 text-sm leading-6 text-white/62">
          {state.premiumInterestRegistered ? "사전예약 mock이 등록되어 있습니다." : "아직 사전예약 mock이 등록되지 않았습니다."}
        </p>
      </Card>

      <div className="grid gap-3">
        <SecondaryButton onClick={() => onNavigate("study")}>시험기간 모드 보기</SecondaryButton>
        <SecondaryButton onClick={() => onNavigate("promise")}>커플/스터디 약속 보기</SecondaryButton>
      </div>
    </div>
  );
}
