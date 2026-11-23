"use client";

import { useState } from "react";
import { buildMonthGrid, formatLongDate, isSameMonth, monthLabel, monthOf, shiftMonth, toIsoDate, todayIso, weekdayNames, type MonthView } from "@/lib/dates";
import styles from "./Scheduler.module.css";

interface DatePickerProps {
  value: string | null;
  onChange: (isoDate: string) => void;
  disabled?: boolean;
}

// One calendar for every date choice in the app (the Figma file needed 41 frames for this)
export default function DatePicker({ value, onChange, disabled = false }: DatePickerProps) {
  const today = todayIso();
  const [view, setView] = useState<MonthView>(monthOf(value ?? today));
  // Going back past the current month is pointless, since past dates can't be picked
  const atCurrentMonth = isSameMonth(view, monthOf(today));

  return (
    <div className={styles.calendar}>
      <div className={styles.monthRow}>
        <button className={styles.monthArrow} onClick={() => setView(shiftMonth(view, -1))} disabled={disabled || atCurrentMonth} aria-label="Previous month">‹</button>
        <p className={styles.monthName}>{monthLabel(view)}</p>
        <button className={styles.monthArrow} onClick={() => setView(shiftMonth(view, 1))} disabled={disabled} aria-label="Next month">›</button>
      </div>
      <MonthGrid view={view} value={value} today={today} disabled={disabled} onChange={onChange} />
      <p className={styles.selectedDate}>{value ? formatLongDate(value) : "No date chosen yet"}</p>
    </div>
  );
}

interface MonthGridProps extends DatePickerProps {
  view: MonthView;
  today: string;
}

function MonthGrid({ view, value, today, disabled, onChange }: MonthGridProps) {
  return (
    <div className={styles.grid}>
      {weekdayNames().map((name) => <span key={name} className={styles.weekday}>{name}</span>)}
      {buildMonthGrid(view).flat().map((day, index) => {
        if (day === null) {
          return <span key={`empty-${index}`} />;
        }
        const isoDate = toIsoDate(view.year, view.monthIndex, day);
        const isPast = isoDate < today;
        return (
          <button key={isoDate} className={isoDate === value ? styles.daySelected : styles.day} disabled={disabled || isPast} onClick={() => onChange(isoDate)} aria-pressed={isoDate === value}>
            {day}
          </button>
        );
      })}
    </div>
  );
}
