import type { MonetizationState } from "../types";
import { Card, PrimaryButton, TextInput } from "../components/ui";

export function PricingScreen({
  state,
  onChange,
}: {
  state: MonetizationState;
  onChange: (state: MonetizationState) => void;
}) {
  const register = () => {
    onChange({ ...state, premiumInterestRegistered: true });
  };

  return (
    <div className="grid gap-5">
      <header className="pt-2">
        <p className="text-sm font-bold text-mint">프리미엄 사전예약</p>
        <h1 className="mt-3 text-3xl font-bold">밤 루틴이 맞았다면, 더 단단하게 이어갈 수 있습니다.</h1>
      </header>

      <div className="grid gap-3">
        <PlanCard
          active={state.selectedPlan === "monthly"}
          title="월간"
          price="월 2,900원"
          description="고급 리포트와 프리미엄 루틴 mock"
          onClick={() => onChange({ ...state, selectedPlan: "monthly" })}
        />
        <PlanCard
          active={state.selectedPlan === "yearly"}
          title="연간"
          price="연 29,000원"
          description="꾸준히 쓰는 사람을 위한 절약 플랜"
          onClick={() => onChange({ ...state, selectedPlan: "yearly" })}
        />
        <PlanCard
          active={state.selectedPlan === "exam"}
          title="시험기간"
          price="3개월 9,900원"
          description="수험생과 스터디그룹용 집중 플랜"
          onClick={() => onChange({ ...state, selectedPlan: "exam" })}
        />
      </div>

      <Card className="grid gap-4">
        <h2 className="text-lg font-bold">출시 알림 받기</h2>
        <p className="text-sm leading-6 text-white/62">실제 결제는 없습니다. 관심 등록만 localStorage에 저장합니다.</p>
        <TextInput value={state.premiumInterestEmail} onChange={(premiumInterestEmail) => onChange({ ...state, premiumInterestEmail })} placeholder="이메일 또는 메모" />
        <PrimaryButton disabled={!state.premiumInterestEmail.trim()} onClick={register}>
          사전예약하기
        </PrimaryButton>
        {state.premiumInterestRegistered ? (
          <p className="rounded-2xl bg-mint/14 p-3 text-sm font-bold text-mint">등록되었습니다. 출시되면 다시 알려드리는 흐름의 mock입니다.</p>
        ) : null}
      </Card>
    </div>
  );
}

function PlanCard({
  active,
  title,
  price,
  description,
  onClick,
}: {
  active: boolean;
  title: string;
  price: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-[28px] border p-5 text-left shadow-soft transition ${
        active ? "border-mint bg-mint/12" : "border-white/10 bg-white/[0.075]"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-lg font-bold text-white">{title}</p>
          <p className="mt-2 text-2xl font-bold text-mint">{price}</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-bold ${active ? "bg-mint text-night-950" : "bg-white/10 text-white/56"}`}>
          선택
        </span>
      </div>
      <p className="mt-4 text-sm leading-6 text-white/62">{description}</p>
    </button>
  );
}
