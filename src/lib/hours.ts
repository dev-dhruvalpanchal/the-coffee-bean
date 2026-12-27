import { cafe } from "@/data/cafe";

const DAY_INDEX: Record<string, number> = {
  Mon: 0,
  Tue: 1,
  Wed: 2,
  Thu: 3,
  Fri: 4,
  Sat: 5,
  Sun: 6,
};

export type OpenStatus = {
  isOpen: boolean;
  label: string;
  detail: string;
  dayIndex: number;
  timeLabel: string;
};

function toMinutes(value: string) {
  const [hour, minute] = value.split(":").map(Number);
  return hour * 60 + minute;
}

// The café's Google profile lists 11 AM–12 AM for every day (Asia/Kolkata).
export function getOpenStatus(now: Date = new Date()): OpenStatus {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);

  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((entry) => entry.type === type)?.value ?? "";

  const weekday = part("weekday");
  const hour = Number(part("hour")) % 24;
  const minute = Number(part("minute"));
  const minutes = hour * 60 + minute;
  const opensAt = toMinutes(cafe.hours.opens);
  const closesAt = opensAt + (24 * 60 - opensAt); // midnight
  const isOpen = minutes >= opensAt && minutes < closesAt;

  return {
    isOpen,
    label: isOpen ? "Open now" : "Closed now",
    detail: isOpen ? "Closes at 12:00 AM" : "Opens at 11:00 AM",
    dayIndex: DAY_INDEX[weekday] ?? 0,
    timeLabel: `${String(hour).padStart(2, "0")}:${String(minute).padStart(
      2,
      "0"
    )} IST`,
  };
}
