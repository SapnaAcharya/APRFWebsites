/*
 * Event dates and labels, shared by the admin, the database reads and the
 * event pages (safe to use in client and server code).
 *
 * All event times are Nepal time (UTC+5:45, no daylight saving). The admin
 * types a date and an optional time; date values are stored as readable
 * Nepal-local text (for example, "20 Dec 2026, 14:30").
 * Whether an event is upcoming, happening now or past is worked out from
 * its dates, never stored.
 *
 * Pending APRF approval: the labels below ("In person", "Happening now",
 * "Time to be announced", ...) are new wording for the event cards.
 */

export const EVENT_TIME_ZONE = "Asia/Kathmandu";
const NEPAL_OFFSET_MS = (5 * 60 + 45) * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

export const EVENT_FORMATS = ["IN_PERSON", "ONLINE", "HYBRID"] as const;
export type EventFormat = (typeof EVENT_FORMATS)[number];

export const formatLabels: Record<EventFormat, string> = {
  IN_PERSON: "In person",
  ONLINE: "Online",
  HYBRID: "In person and online",
};

export function isEventFormat(value: unknown): value is EventFormat {
  return typeof value === "string" && (EVENT_FORMATS as readonly string[]).includes(value);
}

export type EventStatus = "upcoming" | "now" | "past";

/** What the date logic needs from an event. Dates use readable Nepal-local text. */
export type EventTiming = {
  startsAt: string;
  startTimeSet: boolean;
  endsAt: string | null;
  endTimeSet: boolean;
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH_NUMBER = new Map(MONTHS.map((month, index) => [month, index]));

/** Store a Nepal-local date as "20 Dec 2026, 14:30". */
export function formatStoredEventDate(value: Date | number): string {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) throw new Error("Invalid event date.");
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: EVENT_TIME_ZONE, day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(date);
  const partValue = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? "";
  return `${partValue("day")} ${partValue("month")} ${partValue("year")}, ${partValue("hour")}:${partValue("minute")}`;
}

/** Parse a stored Nepal-local date to its UTC timestamp. */
export function parseStoredEventDate(value: string): number {
  if (!/^\d{2} [A-Z][a-z]{2} \d{4}, /.test(value)) return Date.parse(value);
  const match = /^(\d{2}) ([A-Z][a-z]{2}) (\d{4}), ([01]\d|2[0-3]):([0-5]\d)$/.exec(value);
  if (!match) return Number.NaN;
  const [, dayText, monthText, yearText, hourText, minuteText] = match;
  const month = MONTH_NUMBER.get(monthText);
  if (month === undefined) return Number.NaN;
  const year = Number(yearText), day = Number(dayText), hour = Number(hourText), minute = Number(minuteText);
  const timestamp = Date.UTC(year, month, day, hour, minute) - NEPAL_OFFSET_MS;
  const check = new Date(timestamp + NEPAL_OFFSET_MS);
  return check.getUTCFullYear() === year && check.getUTCMonth() === month && check.getUTCDate() === day &&
    check.getUTCHours() === hour && check.getUTCMinutes() === minute ? timestamp : Number.NaN;
}

export function storedEventDateToIso(value: string): string {
  const timestamp = parseStoredEventDate(value);
  if (!Number.isFinite(timestamp)) throw new Error("Invalid stored event date.");
  return new Date(timestamp).toISOString();
}

/** "2027-03-20" + "10:30" (Nepal time) → readable Nepal-local text. Empty time = 00:00. */
export function fromNepalTime(date: string, time: string): string {
  const [y, m, d] = date.split("-").map(Number);
  const [hh, mm] = time ? time.split(":").map(Number) : [0, 0];
  return formatStoredEventDate(Date.UTC(y, m - 1, d, hh, mm) - NEPAL_OFFSET_MS);
}

/** A stored moment → its Nepal date "YYYY-MM-DD" and time "HH:MM" (for the admin form). */
export function toNepalParts(value: Date | string): { date: string; time: string } {
  const timestamp = value instanceof Date ? value.getTime() : parseStoredEventDate(value);
  const iso = new Date(timestamp + NEPAL_OFFSET_MS).toISOString();
  return { date: iso.slice(0, 10), time: iso.slice(11, 16) };
}

/** The last moment of the Nepal day that `value` falls on. */
function endOfNepalDay(value: number): number {
  const local = value + NEPAL_OFFSET_MS;
  return local - (local % DAY_MS) + DAY_MS - 1 - NEPAL_OFFSET_MS;
}

/**
 * When the event is over: its end time, or the end of its last day when
 * only the day is known, or the end of its start day when it has no end.
 */
export function eventEndsAt(e: EventTiming): number {
  if (e.endsAt) {
    const end = parseStoredEventDate(e.endsAt);
    return e.endTimeSet ? end : endOfNepalDay(end);
  }
  return endOfNepalDay(parseStoredEventDate(e.startsAt));
}

export function eventStatus(e: EventTiming, now: number): EventStatus {
  if (now < parseStoredEventDate(e.startsAt)) return "upcoming";
  if (now <= eventEndsAt(e)) return "now";
  return "past";
}

/** The next moment at which this event changes status, or null if it never will. */
export function nextStatusChange(e: EventTiming, now: number): number | null {
  const start = parseStoredEventDate(e.startsAt);
  if (now < start) return start;
  const end = eventEndsAt(e);
  return now <= end ? end + 1 : null;
}

const part = (value: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: EVENT_TIME_ZONE, ...options }).format(new Date(parseStoredEventDate(value)));

const fullDate = (value: string) => part(value, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const time = (value: string) =>
  new Intl.DateTimeFormat("en-US", { timeZone: EVENT_TIME_ZONE, hour: "numeric", minute: "2-digit" }).format(new Date(parseStoredEventDate(value)));

/**
 * The date line and time line of an event, in Nepal time:
 *   "Saturday, 20 March 2027" / "10:00 AM – 1:00 PM (Nepal time)"
 *   "20–22 March 2027" / "Starts 10:00 AM (Nepal time)"
 */
export function formatEventWhen(e: EventTiming, status: EventStatus): { date: string; time: string | null } {
  const startDay = toNepalParts(e.startsAt).date;
  const endDay = e.endsAt ? toNepalParts(e.endsAt).date : startDay;
  const sameDay = startDay === endDay;

  let date: string;
  if (sameDay) {
    date = fullDate(e.startsAt);
  } else {
    const [sy, sm] = startDay.split("-");
    const [ey, em] = endDay.split("-");
    const end = part(e.endsAt!, { day: "numeric", month: "long", year: "numeric" });
    if (sy === ey && sm === em) date = `${part(e.startsAt, { day: "numeric" })}–${end}`;
    else if (sy === ey) date = `${part(e.startsAt, { day: "numeric", month: "long" })} – ${end}`;
    else date = `${part(e.startsAt, { day: "numeric", month: "long", year: "numeric" })} – ${end}`;
  }

  let when: string | null = null;
  if (e.startTimeSet) {
    if (sameDay && e.endsAt && e.endTimeSet) when = `${time(e.startsAt)} – ${time(e.endsAt)}`;
    else when = sameDay ? time(e.startsAt) : `Starts ${time(e.startsAt)}`;
    when += " (Nepal time)";
  } else if (status === "upcoming") {
    when = "Time to be announced";
  }

  return { date, time: when };
}

/** Day and short month for the date tile on a card: { day: "20", month: "Mar", year: "2027" }. */
export function eventDateTile(startsAt: string): { day: string; month: string; year: string } {
  return {
    day: part(startsAt, { day: "numeric" }),
    month: part(startsAt, { month: "short" }),
    year: part(startsAt, { year: "numeric" }),
  };
}

export function statusLabel(status: EventStatus, startTimeSet: boolean): string {
  if (status === "upcoming") return "Upcoming";
  if (status === "now") return startTimeSet ? "Happening now" : "Today";
  return "Past event";
}
