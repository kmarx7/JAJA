import type { ReminderStatus } from "../types";

export function ReminderList({
  reminders,
  onDone,
  onSnooze,
  onDelete,
}: {
  reminders: ReminderStatus[];
  onDone: (id: string) => void;
  onSnooze: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const visible = reminders.filter((item) => item.status !== "deleted");

  if (!visible.length) {
    return <p className="rounded-2xl bg-white/[0.06] p-4 text-sm text-white/58">아침에 다시 볼 일이 없습니다.</p>;
  }

  return (
    <div className="grid gap-3">
      {visible.map((item) => (
        <div key={item.id} className="rounded-2xl border border-white/10 bg-night-950/55 p-4">
          <div className="flex items-start justify-between gap-3">
            <p className={`text-base leading-6 ${item.status === "done" ? "text-white/40 line-through" : "text-white"}`}>
              {item.text}
            </p>
            {item.status === "snoozed" ? <span className="shrink-0 rounded-full bg-lavender/16 px-2 py-1 text-xs text-lavender">10분 뒤</span> : null}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <button className="rounded-xl bg-mint/16 px-2 py-2 text-xs font-bold text-mint" onClick={() => onDone(item.id)}>
              완료
            </button>
            <button className="rounded-xl bg-white/8 px-2 py-2 text-xs font-bold text-white/72" onClick={() => onSnooze(item.id)}>
              10분 뒤
            </button>
            <button className="rounded-xl bg-white/8 px-2 py-2 text-xs font-bold text-white/58" onClick={() => onDelete(item.id)}>
              삭제
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
