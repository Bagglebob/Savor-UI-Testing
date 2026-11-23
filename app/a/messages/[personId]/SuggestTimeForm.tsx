"use client";

import { useState } from "react";
import DatePicker from "@/components/DatePicker";
import TimeSlots from "@/components/TimeSlots";
import { respondToInvitation } from "@/lib/actions";
import type { Invitation } from "@/lib/data";
import { formatShortDate, formatTime } from "@/lib/dates";
import type { InvitationResponse } from "@/lib/store";
import styles from "../messages.module.css";

interface SuggestTimeFormProps {
  invitation: Invitation;
  response: InvitationResponse;
  onClose: () => void;
}

// Only the date and time can change here; the venue stays the same, as agreed for task 3
export default function SuggestTimeForm({ invitation, response, onClose }: SuggestTimeFormProps) {
  // When editing an earlier suggestion, start from it instead of an empty calendar
  const [date, setDate] = useState<string | null>(response.proposedDate);
  const [time, setTime] = useState<string | null>(response.proposedTime);
  const isComplete = date !== null && time !== null;
  const sameAsOriginal = date === invitation.date && time === invitation.time;
  const canSend = isComplete && !sameAsOriginal;

  function sendNewTime() {
    respondToInvitation(invitation.id, { status: "time-proposed", proposedDate: date, proposedTime: time });
    onClose();
  }

  return (
    <div className={styles.suggestForm}>
      <p className={styles.panelNote}>Original: {formatShortDate(invitation.date)} · {formatTime(invitation.time)}</p>
      <p className={styles.formTitle}>Suggest a new date & time</p>
      <DatePicker value={date} onChange={setDate} />
      <TimeSlots value={time} onChange={setTime} />
      <button className={styles.primaryButton} disabled={!canSend} onClick={sendNewTime}>Send new time</button>
      {sameAsOriginal && <p className={styles.panelNote}>That’s the original time. Pick a different date or time.</p>}
      <button className={styles.linkButtonCentered} onClick={onClose}>Cancel</button>
    </div>
  );
}
