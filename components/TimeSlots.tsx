import { formatTime, TIME_SLOTS } from "@/lib/dates";
import styles from "./Scheduler.module.css";

interface TimeSlotsProps {
  value: string | null;
  onChange: (time: string) => void;
  disabled?: boolean;
}

export default function TimeSlots({ value, onChange, disabled = false }: TimeSlotsProps) {
  return (
    <div className={styles.timeBlock}>
      <p className={styles.fieldLabel}>Choose a time</p>
      <div className={styles.timeGrid}>
        {TIME_SLOTS.map((time) => (
          <button key={time} className={time === value ? styles.timeSelected : styles.time} disabled={disabled} onClick={() => onChange(time)} aria-pressed={time === value}>
            {formatTime(time)}
          </button>
        ))}
      </div>
      <p className={styles.hint}>San Francisco time · PST</p>
    </div>
  );
}
