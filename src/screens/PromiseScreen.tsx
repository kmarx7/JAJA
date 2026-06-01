import type { MonetizationState } from "../types";
import { Card, ChipSelector, PrimaryButton, SecondaryButton, TextInput } from "../components/ui";

export function PromiseScreen({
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
        <p className="text-sm font-bold text-mint">수면 약속 mock</p>
        <h1 className="mt-3 text-3xl font-bold">같이 내려놓는 밤을 만듭니다.</h1>
        <p className="mt-3 text-sm leading-6 text-white/62">감시가 아니라 약속입니다. 오늘 루틴을 마치면 서로 확인한 것처럼 보여주는 mock 기능입니다.</p>
      </header>

      <Card className="grid gap-4">
        <ChipSelector
          options={[
            { value: "study", label: "스터디그룹" },
            { value: "friend", label: "친구" },
            { value: "couple", label: "커플" },
          ]}
          selected={state.promiseType}
          onChange={(promiseType) => onChange({ ...state, promiseType: promiseType as MonetizationState["promiseType"] })}
        />
        <TextInput value={state.promisePartnerName} onChange={(promisePartnerName) => onChange({ ...state, promisePartnerName })} placeholder="약속할 사람 또는 그룹 이름" />
        <PrimaryButton onClick={() => onChange({ ...state, promiseEnabled: !state.promiseEnabled })}>
          {state.promiseEnabled ? "약속 mock 끄기" : "오늘 약속 mock 켜기"}
        </PrimaryButton>
      </Card>

      {state.promiseEnabled ? (
        <Card className="border-mint/20 bg-mint/10">
          <p className="text-sm font-bold text-mint">{state.promisePartnerName || "약속 상대"}에게 오늘 루틴 완료가 공유될 예정입니다.</p>
          <p className="mt-2 text-sm leading-6 text-white/64">실제 알림이나 서버 공유는 없는 MVP mock입니다.</p>
        </Card>
      ) : null}

      <SecondaryButton onClick={onPricing}>그룹 기능 가격 보기</SecondaryButton>
    </div>
  );
}
