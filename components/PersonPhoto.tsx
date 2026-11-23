"use client";

import { useState } from "react";
import { photoUrl, type Person } from "@/lib/data";
import styles from "./PersonPhoto.module.css";

interface PersonPhotoProps {
  person: Person;
  className: string;
}

// Only Sofia, Theo, Amara and Leo have portraits from Figma; everyone else shows their initial instead of a broken image
export default function PersonPhoto({ person, className }: PersonPhotoProps) {
  const [failedToLoad, setFailedToLoad] = useState(false);

  if (failedToLoad) {
    return <div className={`${className} ${styles.initial}`}>{person.name.charAt(0)}</div>;
  }
  return (
    <img
      className={`${className} ${styles.photo}`}
      src={photoUrl(person.photo)}
      alt={`Portrait of ${person.name}`}
      onError={() => setFailedToLoad(true)}
    />
  );
}
