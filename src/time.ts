import { DateTime } from "luxon";
export function elapsed(start: string, zone: string, now = Date.now()) {
  const from = DateTime.fromISO(start, { zone });
  const d = DateTime.fromMillis(Math.max(now, from.toMillis()), { zone }).diff(
    from,
    ["years", "months", "days", "hours", "minutes", "seconds"],
  );
  return [d.years, d.months, d.days, d.hours, d.minutes, Math.floor(d.seconds)];
}
export function countdown(
  c: {
    meetingCountdownEnabled: boolean;
    meetingDate: string | null;
    zone: string;
  },
  now = Date.now(),
) {
  if (!c.meetingCountdownEnabled || !c.meetingDate) return null;
  const s = Math.ceil(
    (DateTime.fromISO(c.meetingDate, { zone: c.zone }).toMillis() - now) / 1000,
  );
  return s > 0
    ? [
        Math.floor(s / 86400),
        Math.floor(s / 3600) % 24,
        Math.floor(s / 60) % 60,
        s % 60,
      ]
    : null;
}
export function day(zone: string, now = Date.now()) {
  return Math.floor(
    DateTime.fromMillis(now, { zone })
      .toUTC(0, { keepLocalTime: true })
      .toMillis() / 86400000,
  );
}

export const OPENING_AT = Date.parse("2026-12-20T00:00:00+00:00");
export const OPENING_MODE: "PREVIEW" | "COUNTDOWN" | "OPEN" = import.meta.env?.DEV ? "PREVIEW" : "COUNTDOWN";
export function openingSeconds(now = Date.now(), target = OPENING_AT) {
  return Math.max(0, Math.ceil((target - now) / 1000));
}
