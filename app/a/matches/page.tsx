"use client";

import Link from "next/link";
import BottomNav from "@/components/BottomNav";
import { listConversations } from "@/lib/conversations";
import { useAppState } from "@/lib/store";
import styles from "../messages/messages.module.css";

// Not part of any test task; it exists so the Matches tab never leads to a dead end
export default function MatchesPage() {
  const plans = listConversations(useAppState()).filter((summary) => summary.badge !== "");
  return (
    <>
      <main className={styles.listPage}>
        <h1 className={styles.screenLabel}>MATCHES</h1>
        <p className={styles.panelNote}>People you have plans or open requests with.</p>
        {plans.map(({ person, badge }) => (
          <Link key={person.id} href={`/a/messages/${person.id}`} className={styles.row}>
            <span className={styles.rowName}>{person.name}, {person.age}</span>
            <span className={styles.pill}>{badge}</span>
          </Link>
        ))}
      </main>
      <BottomNav active="matches" />
    </>
  );
}
