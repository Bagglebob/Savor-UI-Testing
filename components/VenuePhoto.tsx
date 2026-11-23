"use client";

import { useState } from "react";
import { photoUrl, type Venue } from "@/lib/data";
import styles from "./VenuePhoto.module.css";

interface VenuePhotoProps {
  venue: Venue;
}

// Only 3 of the 11 venues have photos from Figma so far; the rest fall back to a plain tile instead of a broken image
export default function VenuePhoto({ venue }: VenuePhotoProps) {
  const [failedToLoad, setFailedToLoad] = useState(false);

  if (failedToLoad) {
    return <div className={styles.fallback}>{venue.typeLabel}</div>;
  }
  return (
    <img
      className={styles.photo}
      src={photoUrl(venue.photo)}
      alt={`Inside ${venue.name}`}
      onError={() => setFailedToLoad(true)}
    />
  );
}
