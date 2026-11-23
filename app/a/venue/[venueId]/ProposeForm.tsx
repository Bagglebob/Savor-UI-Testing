"use client";

import { useState } from "react";
import DatePicker from "@/components/DatePicker";
import TimeSlots from "@/components/TimeSlots";
import { findSentRequest, sendRequest, undoRequest } from "@/lib/actions";
import type { Person, Venue } from "@/lib/data";
import { useAppState, type SentRequest } from "@/lib/store";
import styles from "./people.module.css";

const MESSAGE_LIMIT = 200;

interface ProposeFormProps {
  person: Person;
  venue: Venue;
}

// Task 2. Nothing is pre-selected (unlike the Figma mock-up), so testers must actively pick a date and time
export default function ProposeForm({ person, venue }: ProposeFormProps) {
  const sentRequest = findSentRequest(useAppState(), person.id);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  // After sending, show what was sent; after Undo, the tester's draft is still here to edit
  const shown = sentRequest ?? { date, time, message };
  const isSent = sentRequest !== undefined;

  return (
    <div className={styles.proposeForm}>
      <p className={styles.formTitle}>Propose a date & time</p>
      <DatePicker value={shown.date} onChange={setDate} disabled={isSent} />
      <TimeSlots value={shown.time} onChange={setTime} disabled={isSent} />
      <MessageField inputId={`message-${person.id}`} value={shown.message} onChange={setMessage} disabled={isSent} />
      {isSent
        ? <SentState request={sentRequest} />
        : <SendButton canSend={date !== null && time !== null && message.trim() !== ""} onSend={() => sendRequest({ personId: person.id, venueId: venue.id, date: date!, time: time!, message: message.trim() })} />}
    </div>
  );
}

interface MessageFieldProps {
  inputId: string;
  value: string;
  onChange: (text: string) => void;
  disabled: boolean;
}

// Each open profile has its own message box, so the id includes the person to keep the label linked to the right one
function MessageField({ inputId, value, onChange, disabled }: MessageFieldProps) {
  return (
    <div className={styles.messageField}>
      <label className={styles.formLabel} htmlFor={inputId}>Your message</label>
      <textarea id={inputId} className={styles.textarea} value={value} maxLength={MESSAGE_LIMIT} disabled={disabled} placeholder="Say hello and suggest what you’d like to try…" onChange={(event) => onChange(event.target.value)} />
      <div className={styles.messageMeta}>
        {value !== "" && !disabled ? <button className={styles.clearButton} onClick={() => onChange("")}>Clear</button> : <span />}
        <span>{value.length} / {MESSAGE_LIMIT}</span>
      </div>
    </div>
  );
}

function SendButton({ canSend, onSend }: { canSend: boolean; onSend: () => void }) {
  // The note explains why the button is greyed out, so testers aren't left guessing
  const note = canSend ? "Your selected date and time are a proposal, not a reservation." : "Pick a date and a time, and add a short message to send.";
  return (
    <>
      <button className={styles.sendButton} disabled={!canSend} onClick={onSend}>Send request</button>
      <p className={styles.formNote}>{note}</p>
    </>
  );
}

function SentState({ request }: { request: SentRequest }) {
  return (
    <>
      <button className={styles.sentButton} onClick={() => undoRequest(request.id)}>Request sent · Undo</button>
      <p className={styles.formNote}>Your message, date and time were sent with your request.</p>
    </>
  );
}
