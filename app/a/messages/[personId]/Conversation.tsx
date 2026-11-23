"use client";

import Link from "next/link";
import { useState } from "react";
import PersonPhoto from "@/components/PersonPhoto";
import { findSentRequest, invitationFrom, sendChatMessage } from "@/lib/actions";
import { cuisineName, type Person } from "@/lib/data";
import { useAppState, type ChatMessage } from "@/lib/store";
import InvitationPanel from "./InvitationPanel";
import SentRequestPanel from "./SentRequestPanel";
import styles from "../messages.module.css";

interface ConversationProps {
  person: Person;
}

// Figma "Messages · Sofia": profile and request card on top, chat below, message box pinned at the bottom
export default function Conversation({ person }: ConversationProps) {
  const state = useAppState();
  const invitation = invitationFrom(person.id);
  const sentRequest = findSentRequest(state, person.id);
  const chat = state.messages.filter((message) => message.personId === person.id);

  return (
    <>
      <ConversationHeader />
      <main className={styles.conversationBody}>
        <div className={styles.profileCard}>
          <ProfileSummary person={person} />
          {invitation && <InvitationPanel invitation={invitation} person={person} />}
          {sentRequest && <SentRequestPanel request={sentRequest} person={person} />}
        </div>
        <ChatThread person={person} chat={chat} />
      </main>
      <Composer personId={person.id} />
    </>
  );
}

function ConversationHeader() {
  return (
    <header className={styles.conversationHeader}>
      <Link href="/a/messages" className={styles.backLink}>
        <img src="/icons/arrow-left.svg" alt="" width={18} height={18} />
        MESSAGES
      </Link>
      <span className={styles.headerHint}>Conversation</span>
    </header>
  );
}

function ProfileSummary({ person }: ConversationProps) {
  const [showDetails, setShowDetails] = useState(false);
  return (
    <>
      <div className={styles.profileTop}>
        <PersonPhoto person={person} className={styles.profilePhoto} />
        <div className={styles.profileText}>
          <h1 className={styles.profileName}>{person.name}, {person.age}</h1>
          <p className={styles.profileBio}>{person.bio}</p>
        </div>
      </div>
      <button className={styles.linkButton} onClick={() => setShowDetails(!showDetails)} aria-expanded={showDetails}>
        {showDetails ? "Hide details" : "View more details"}
      </button>
      {showDetails && <ProfileDetails person={person} />}
    </>
  );
}

function ProfileDetails({ person }: ConversationProps) {
  return (
    <div className={styles.details}>
      <p className={styles.detailLabel}>A DATE HERE COULD BE</p>
      <p className={styles.detailText}>{person.dateIdea}</p>
      <p className={styles.detailLabel}>ASK ME ABOUT</p>
      <p className={styles.detailText}>{person.askMeAbout}</p>
      <p className={styles.detailLabel}>LOVES</p>
      <p className={styles.detailText}>{person.cuisines.map(cuisineName).join(", ")} food · {person.distanceKm} km away</p>
    </div>
  );
}

function ChatThread({ person, chat }: { person: Person; chat: ChatMessage[] }) {
  return (
    <section className={styles.chat}>
      <p className={styles.dayLabel}>TODAY</p>
      <p className={styles.chatHint}>Chat first. Replying doesn’t accept the plan.</p>
      {chat.map((message) => (
        <div key={message.id} className={message.from === "me" ? styles.bubbleRowMine : styles.bubbleRow}>
          <div className={message.from === "me" ? styles.bubbleMine : styles.bubble}>
            <p className={styles.bubbleMeta}>{message.from === "me" ? "You" : person.name} · {message.time}</p>
            <p className={styles.bubbleText}>{message.text}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

function Composer({ personId }: { personId: string }) {
  const [draft, setDraft] = useState("");
  const canSend = draft.trim() !== "";
  // A form, so pressing Enter on a phone keyboard sends the message too
  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (canSend) {
      sendChatMessage(personId, draft.trim());
      setDraft("");
    }
  }
  return (
    <form className={styles.composer} onSubmit={handleSubmit}>
      <div className={styles.composerRow}>
        <input className={styles.composerInput} value={draft} placeholder="Write a message…" aria-label="Write a message" onChange={(event) => setDraft(event.target.value)} />
        <button type="submit" className={styles.composerSend} disabled={!canSend}>Send</button>
      </div>
      <p className={styles.composerHint}>Your reply won’t accept or decline the request.</p>
    </form>
  );
}
