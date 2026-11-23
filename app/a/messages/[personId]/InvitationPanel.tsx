"use client";

import { useState } from "react";
import { respondToInvitation, responseFor } from "@/lib/actions";
import { STATUS_LABELS } from "@/lib/conversations";
import { findVenue, type Invitation, type Person } from "@/lib/data";
import { formatShortDate, formatTime } from "@/lib/dates";
import { useAppState, type InvitationResponse } from "@/lib/store";
import SuggestTimeForm from "./SuggestTimeForm";
import styles from "../messages.module.css";

interface InvitationPanelProps {
  invitation: Invitation;
  person: Person;
}

const BACK_TO_AWAITING: InvitationResponse = { status: "awaiting", proposedDate: null, proposedTime: null };

// Task 3. Collapsed it shows where and when; "View request" opens the invitation and the ways to answer it
export default function InvitationPanel({ invitation, person }: InvitationPanelProps) {
  const response = responseFor(useAppState(), invitation.id);
  const [open, setOpen] = useState(false);
  const [suggesting, setSuggesting] = useState(false);
  const venue = findVenue(invitation.venueId);

  return (
    <div className={styles.requestPanel}>
      <div className={styles.divider} />
      <button className={styles.requestToggle} onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className={styles.requestToggleLabel}>{open ? "Hide request" : "View request"}</span>
        <span className={styles.pill}>{STATUS_LABELS[response.status]}</span>
      </button>
      <p className={styles.requestVenue}>{venue?.name}</p>
      <p className={styles.requestWhen}>{whenLine(invitation, response, person)}</p>
      {open && <OpenedInvitation invitation={invitation} response={response} person={person} suggesting={suggesting} setSuggesting={setSuggesting} />}
    </div>
  );
}

interface OpenedInvitationProps extends InvitationPanelProps {
  response: InvitationResponse;
  suggesting: boolean;
  setSuggesting: (suggesting: boolean) => void;
}

// The invitation message, then either the answer buttons or the suggest-a-time form
function OpenedInvitation({ invitation, response, person, suggesting, setSuggesting }: OpenedInvitationProps) {
  return (
    <>
      <div className={styles.invitationBox}>
        <p className={styles.invitationLabel}>{person.name.toUpperCase()}’S INVITATION</p>
        <p className={styles.invitationText}>{invitation.message}</p>
      </div>
      {suggesting
        ? <SuggestTimeForm invitation={invitation} response={response} onClose={() => setSuggesting(false)} />
        : <ResponseArea invitation={invitation} response={response} person={person} onSuggest={() => setSuggesting(true)} />}
    </>
  );
}

// After a new time is proposed, the line shows that time instead of the original one
function whenLine(invitation: Invitation, response: InvitationResponse, person: Person): string {
  const hasProposal = response.status === "time-proposed" && response.proposedDate && response.proposedTime;
  if (hasProposal) {
    return `Waiting for ${person.name} · You proposed ${formatShortDate(response.proposedDate!)} · ${formatTime(response.proposedTime!)}`;
  }
  return `${formatShortDate(invitation.date)} · ${formatTime(invitation.time)} · San Francisco`;
}

interface ResponseAreaProps {
  invitation: Invitation;
  response: InvitationResponse;
  person: Person;
  onSuggest: () => void;
}

function ResponseArea({ invitation, response, person, onSuggest }: ResponseAreaProps) {
  if (response.status === "awaiting") {
    return <AnswerButtons invitationId={invitation.id} onSuggest={onSuggest} />;
  }
  // Every answer can be changed, so a wrong tap during a test can be recovered from
  const outcome = {
    accepted: "You accepted the plan. This does not book a table.",
    declined: "You declined this plan, not the conversation. You can keep chatting.",
    "time-proposed": `Your new date and time were proposed. ${person.name} still needs to agree.`,
  }[response.status];
  const isProposal = response.status === "time-proposed";
  return (
    <>
      <p className={response.status === "accepted" ? styles.outcomeGood : styles.panelNote}>{outcome}</p>
      <button className={isProposal ? styles.outlineButton : styles.linkButtonCentered} onClick={isProposal ? onSuggest : () => respondToInvitation(invitation.id, BACK_TO_AWAITING)}>
        {isProposal ? "Edit suggestion" : "Change response"}
      </button>
    </>
  );
}

function AnswerButtons({ invitationId, onSuggest }: { invitationId: string; onSuggest: () => void }) {
  const accept = () => respondToInvitation(invitationId, { status: "accepted", proposedDate: null, proposedTime: null });
  const decline = () => respondToInvitation(invitationId, { status: "declined", proposedDate: null, proposedTime: null });
  return (
    <>
      <button className={styles.primaryButton} onClick={accept}>Accept plan</button>
      <button className={styles.outlineButton} onClick={onSuggest}>Suggest another time</button>
      <button className={styles.linkButtonCentered} onClick={decline}>Decline plan</button>
      <p className={styles.panelNote}>Agree on the plan here; arrange any reservation together.</p>
    </>
  );
}
