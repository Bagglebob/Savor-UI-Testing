import { findVenue, type Person } from "@/lib/data";
import { formatShortDate, formatTime } from "@/lib/dates";
import type { SentRequest } from "@/lib/store";
import styles from "../messages.module.css";

interface SentRequestPanelProps {
  request: SentRequest;
  person: Person;
}

// Shows a request the tester sent from the People screen, so task 2's result is visible afterwards
export default function SentRequestPanel({ request, person }: SentRequestPanelProps) {
  const venue = findVenue(request.venueId);
  return (
    <div className={styles.requestPanel}>
      <div className={styles.divider} />
      <div className={styles.requestToggle}>
        <span className={styles.requestToggleLabel}>Your request</span>
        <span className={styles.pill}>Sent</span>
      </div>
      <p className={styles.requestVenue}>{venue?.name}</p>
      <p className={styles.requestWhen}>{formatShortDate(request.date)} · {formatTime(request.time)} · San Francisco</p>
      <div className={styles.invitationBox}>
        <p className={styles.invitationLabel}>YOUR MESSAGE</p>
        <p className={styles.invitationText}>{request.message}</p>
      </div>
      <p className={styles.panelNote}>Waiting for {person.name} to respond.</p>
    </div>
  );
}
