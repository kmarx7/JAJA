import { TextInput } from "./ui";

export function BedtimeSetup({
  bedtime,
  wakeTime,
  onBedtimeChange,
  onWakeTimeChange,
  mode,
}: {
  bedtime: string;
  wakeTime: string;
  onBedtimeChange: (value: string) => void;
  onWakeTimeChange: (value: string) => void;
  mode: "bedtime" | "wake" | "both";
}) {
  return (
    <div className="grid gap-3">
      {(mode === "bedtime" || mode === "both") && (
        <label className="grid gap-2 text-sm font-semibold text-white/72">
          취침 시간
          <TextInput value={bedtime} onChange={onBedtimeChange} type="time" />
        </label>
      )}
      {(mode === "wake" || mode === "both") && (
        <label className="grid gap-2 text-sm font-semibold text-white/72">
          아침 알림 시간
          <TextInput value={wakeTime} onChange={onWakeTimeChange} type="time" />
        </label>
      )}
    </div>
  );
}
