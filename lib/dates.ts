// Dates are stored as "2026-12-04" and times as "19:00" so they compare and sort as plain text

export const TIME_SLOTS = ["18:00", "18:30", "19:00", "19:30", "20:00", "20:30"];

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export interface MonthView {
  year: number;
  monthIndex: number;
}

export function toIsoDate(year: number, monthIndex: number, day: number): string {
  const month = String(monthIndex + 1).padStart(2, "0");
  return `${year}-${month}-${String(day).padStart(2, "0")}`;
}

// Built from parts, not new Date("2026-12-04"), which would be read as UTC and can shift a day
function parseIsoDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function todayIso(): string {
  const now = new Date();
  return toIsoDate(now.getFullYear(), now.getMonth(), now.getDate());
}

// "19:00" → "7:00 pm"
export function formatTime(time: string): string {
  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours >= 12 ? "pm" : "am";
  const twelveHour = hours % 12 === 0 ? 12 : hours % 12;
  return `${twelveHour}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

// "2026-12-04" → "Fri, 4 December"
export function formatLongDate(isoDate: string): string {
  const date = parseIsoDate(isoDate);
  return `${WEEKDAY_NAMES[date.getDay()]}, ${date.getDate()} ${MONTH_NAMES[date.getMonth()]}`;
}

// "2026-12-04" → "Fri, 4 Dec"
export function formatShortDate(isoDate: string): string {
  const date = parseIsoDate(isoDate);
  return `${WEEKDAY_NAMES[date.getDay()]}, ${date.getDate()} ${MONTH_NAMES[date.getMonth()].slice(0, 3)}`;
}

export function weekdayNames(): string[] {
  return WEEKDAY_NAMES;
}

export function monthLabel(view: MonthView): string {
  return `${MONTH_NAMES[view.monthIndex]} ${view.year}`;
}

export function monthOf(isoDate: string): MonthView {
  const date = parseIsoDate(isoDate);
  return { year: date.getFullYear(), monthIndex: date.getMonth() };
}

export function shiftMonth(view: MonthView, delta: number): MonthView {
  const shifted = new Date(view.year, view.monthIndex + delta, 1);
  return { year: shifted.getFullYear(), monthIndex: shifted.getMonth() };
}

export function isSameMonth(first: MonthView, second: MonthView): boolean {
  return first.year === second.year && first.monthIndex === second.monthIndex;
}

// Weeks of the month as rows of 7; empty cells (null) pad the first and last week
export function buildMonthGrid(view: MonthView): (number | null)[][] {
  const firstWeekday = new Date(view.year, view.monthIndex, 1).getDay();
  const daysInMonth = new Date(view.year, view.monthIndex + 1, 0).getDate();
  const cells: (number | null)[] = Array(firstWeekday).fill(null);
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push(day);
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }
  const weeks: (number | null)[][] = [];
  for (let start = 0; start < cells.length; start += 7) {
    weeks.push(cells.slice(start, start + 7));
  }
  return weeks;
}
