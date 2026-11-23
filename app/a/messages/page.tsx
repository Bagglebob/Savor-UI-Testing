"use client";

import Link from "next/link";
import BottomNav from "@/components/BottomNav";
import PersonPhoto from "@/components/PersonPhoto";
import { listConversations, type ConversationSummary } from "@/lib/conversations";
import { useAppState } from "@/lib/store";
import styles from "./messages.module.css";

// The Figma file only has a single conversation; this list is added so testers can find Sofia among several chats
export default function MessagesPage() {
  const conversations = listConversations(useAppState());
  return (
    <>
      <main className={styles.listPage}>
        <h1 className={styles.screenLabel}>MESSAGES</h1>
        {conversations.map((conversation) => <ConversationRow key={conversation.person.id} conversation={conversation} />)}
      </main>
      <BottomNav active="messages" />
    </>
  );
}

function ConversationRow({ conversation }: { conversation: ConversationSummary }) {
  const { person, preview, badge } = conversation;
  return (
    <Link href={`/a/messages/${person.id}`} className={styles.row}>
      <PersonPhoto person={person} className={styles.rowPhoto} />
      <div className={styles.rowText}>
        <div className={styles.rowTop}>
          <span className={styles.rowName}>{person.name}</span>
          {badge !== "" && <span className={styles.pill}>{badge}</span>}
        </div>
        <p className={styles.rowPreview}>{preview}</p>
      </div>
    </Link>
  );
}
