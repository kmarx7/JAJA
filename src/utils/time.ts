export function timeToMinutes(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function isAfterTime(time: string, now = new Date()) {
  const current = now.getHours() * 60 + now.getMinutes();
  return current >= timeToMinutes(time);
}

export function isMorningAfterWake(wakeTime: string, now = new Date()) {
  const current = now.getHours() * 60 + now.getMinutes();
  return current >= timeToMinutes(wakeTime);
}

export function isSleepWindow(bedtime: string, wakeTime: string, now = new Date()) {
  const current = now.getHours() * 60 + now.getMinutes();
  const bed = timeToMinutes(bedtime);
  const wake = timeToMinutes(wakeTime);

  if (bed > wake) {
    return current >= bed || current < wake;
  }

  return current >= bed && current < wake;
}

export function formatKoreanDateTime(iso: string) {
  return new Intl.DateTimeFormat("ko-KR", {
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function formatTimer(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const seconds = Math.max(0, totalSeconds % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${seconds}`;
}
