"use client";

import Link from "next/link";
import { useState } from "react";
import VenuePhoto from "@/components/VenuePhoto";
import type { Venue } from "@/lib/data";
import styles from "../discover.module.css";

interface VenueCardProps {
  venue: Venue;
}

export default function VenueCard({ venue }: VenueCardProps) {
  // Saving is only remembered while the page is open; it is not part of any test task
  const [saved, setSaved] = useState(false);
  return (
    <article className={styles.venueCard}>
      <div className={styles.atmosphere}>
        <VenuePhoto venue={venue} />
        <span className={styles.moodLabel}>{venue.mood}</span>
        <button className={saved ? styles.saveButtonOn : styles.saveButton} onClick={() => setSaved(!saved)} aria-label={saved ? "Unsave venue" : "Save venue"} aria-pressed={saved}>
          <img src="/icons/bookmark.svg" alt="" width={17} height={17} />
        </button>
      </div>
      <VenueDetails venue={venue} />
    </article>
  );
}

function VenueDetails({ venue }: VenueCardProps) {
  return (
    <div className={styles.venueDetails}>
      <div className={styles.nameRow}>
        <h3 className={styles.venueName}>{venue.name}</h3>
        <span className={styles.metaText}>{venue.distanceKm} km</span>
      </div>
      <p className={styles.metaText}>{venue.typeLabel} · {venue.neighborhood} · {venue.price}</p>
      <p className={styles.venueDescription}>{venue.description}</p>
      <p className={styles.soundNote}>
        <img src="/icons/volume.svg" alt="" width={14} height={14} />
        {venue.soundNote}
      </p>
      <Link href={`/a/venue/${venue.id}`} className={styles.chooseButton}>
        Choose this venue
        <img src="/icons/arrow-right-white.svg" alt="" width={18} height={18} />
      </Link>
    </div>
  );
}
