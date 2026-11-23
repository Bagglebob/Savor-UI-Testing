"use client";

import { useState } from "react";
import PersonPhoto from "@/components/PersonPhoto";
import { findSentRequest } from "@/lib/actions";
import type { Person, Venue } from "@/lib/data";
import { useAppState } from "@/lib/store";
import ProposeForm from "./ProposeForm";
import styles from "./people.module.css";

interface PersonCardProps {
  person: Person;
  venue: Venue;
  interestLabel: string;
}

// Collapsed: a short profile. Expanded: the full profile plus the propose-a-date form (Figma "Venue people" component)
export default function PersonCard({ person, venue, interestLabel }: PersonCardProps) {
  const [expanded, setExpanded] = useState(false);
  const alreadySent = findSentRequest(useAppState(), person.id) !== undefined;
  const toggleLabel = expanded ? "Close profile" : alreadySent ? "Sent · Profile" : "View profile";

  return (
    <article className={alreadySent ? styles.personCardSent : styles.personCard}>
      <div className={styles.personTop}>
        <PersonPhoto person={person} className={styles.portrait} />
        <div className={styles.personText}>
          <h3 className={styles.personName}>{person.name}, {person.age}</h3>
          <p className={styles.personBio}>{person.bio}</p>
        </div>
      </div>
      <div className={styles.personFooter}>
        <span className={styles.interestTag}>
          <img src="/icons/map-pin.svg" alt="" width={12} height={12} />
          {interestLabel}
        </span>
        <button className={styles.toggleProfile} onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>{toggleLabel} →</button>
      </div>
      {expanded && <ExpandedProfile person={person} venue={venue} />}
    </article>
  );
}

function ExpandedProfile({ person, venue }: { person: Person; venue: Venue }) {
  return (
    <div className={styles.expanded}>
      <p className={styles.detailLabel}>A DATE HERE COULD BE</p>
      <p className={styles.detailText}>{person.dateIdea}</p>
      <p className={styles.detailLabel}>ASK ME ABOUT</p>
      <p className={styles.detailText}>{person.askMeAbout}</p>
      <ProposeForm person={person} venue={venue} />
    </div>
  );
}
