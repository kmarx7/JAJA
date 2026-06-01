import { useState } from "react";
import { createNightJournal } from "../utils/storage";
import type { NightJournal } from "../types";
import { Card, ChipSelector, PrimaryButton, ProgressStepper, SecondaryButton, TextInput } from "../components/ui";

const moods = ["좋았음", "괜찮았음", "피곤했음", "복잡했음", "힘들었음"];

export function ShutdownRoutine({
  onComplete,
}: {
  onComplete: (journal: NightJournal) => void;
}) {
  const [step, setStep] = useState(0);
  const [mood, setMood] = useState("괜찮았음");
  const [completedThing, setCompletedThing] = useState("");
  const [reminders, setReminders] = useState([""]);
  const [firstAction, setFirstAction] = useState("");
  const total = 5;

  const cleanReminders = reminders.map((item) => item.trim()).filter(Boolean);
  const canNext =
    step === 0 ||
    (step === 1 && completedThing.trim()) ||
    (step === 2 && cleanReminders.length > 0) ||
    (step === 3 && firstAction.trim()) ||
    step === 4;

  const finish = () => {
    const journal = createNightJournal({
      mood,
      completedThing,
      tomorrowReminders: cleanReminders,
      firstAction,
    });
    onComplete(journal);
  };

  return (
    <div className="grid gap-5">
      <header className="pt-2">
        <p className="text-sm font-bold text-mint">하루 마감 루틴</p>
        <h1 className="mt-3 text-3xl font-bold">오늘은 여기까지</h1>
      </header>
      <ProgressStepper current={step} total={total} />

      <Card>
        {step === 0 && (
          <div className="grid gap-5">
            <h2 className="text-2xl font-bold">오늘 하루는 어땠나요?</h2>
            <ChipSelector
              options={moods.map((value) => ({ value, label: value }))}
              selected={mood}
              onChange={(value) => setMood(value as string)}
            />
          </div>
        )}

        {step === 1 && (
          <div className="grid gap-5">
            <h2 className="text-2xl font-bold">오늘 끝낸 일 하나만 적어볼까요?</h2>
            <TextInput value={completedThing} onChange={setCompletedThing} placeholder="회의 자료를 정리했다." rows={3} />
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-5">
            <div>
              <h2 className="text-2xl font-bold">내일 아침에 기억해야 할 일을 적어두세요.</h2>
              <p className="mt-3 text-sm leading-6 text-white/62">지금 해결하지 않아도 됩니다. 아침에 다시 알려드릴게요.</p>
            </div>
            <div className="grid gap-3">
              {reminders.map((item, index) => (
                <TextInput
                  key={index}
                  value={item}
                  onChange={(value) => setReminders(reminders.map((old, itemIndex) => (itemIndex === index ? value : old)))}
                  placeholder={`기억할 일 ${index + 1}`}
                />
              ))}
            </div>
            <SecondaryButton
              disabled={reminders.length >= 3}
              onClick={() => setReminders([...reminders, ""])}
              className="py-3 text-sm"
            >
              + 하나 더 추가하기
            </SecondaryButton>
          </div>
        )}

        {step === 3 && (
          <div className="grid gap-5">
            <h2 className="text-2xl font-bold">내일 아침 첫 행동은 무엇인가요?</h2>
            {cleanReminders.length ? (
              <ChipSelector
                options={cleanReminders.map((value) => ({ value, label: value }))}
                selected={firstAction || cleanReminders[0]}
                onChange={(value) => setFirstAction(value as string)}
              />
            ) : null}
            <TextInput value={firstAction} onChange={setFirstAction} placeholder="직접 입력하기" />
          </div>
        )}

        {step === 4 && (
          <div className="grid gap-4 py-4 text-center">
            <p className="text-3xl font-bold leading-tight">좋아요. 오늘은 여기까지입니다.</p>
            <p className="text-base leading-7 text-white/66">남은 일은 내일 다시 보면 됩니다.</p>
            <p className="text-base leading-7 text-white/66">이제 휴대폰을 내려놓을 시간입니다.</p>
          </div>
        )}
      </Card>

      <div className="grid gap-3">
        <PrimaryButton disabled={!canNext} onClick={step === 4 ? finish : () => setStep(step + 1)}>
          {step === 4 ? "수면 모드 시작하기" : "다음"}
        </PrimaryButton>
        {step > 0 ? (
          <button type="button" onClick={() => setStep(step - 1)} className="py-2 text-sm font-semibold text-white/52">
            이전
          </button>
        ) : null}
      </div>
    </div>
  );
}
