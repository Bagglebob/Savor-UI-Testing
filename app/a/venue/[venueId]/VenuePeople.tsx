import Link from "next/link";
import BottomNav from "@/components/BottomNav";
import VenuePhoto from "@/components/VenuePhoto";
import { cuisineName, type Person, type Venue } from "@/lib/data";
import { peopleWhoLikeVenue, peopleWhoShareCuisine } from "@/lib/matching";
import PersonCard from "./PersonCard";
import styles from "./people.module.css";

interface VenuePeopleProps {
  venue: Venue;
}

// Prototype A, step 2: the people behind the venue the tester just chose
export default function VenuePeople({ venue }: VenuePeopleProps) {
  const cuisine = cuisineName(venue.cuisine);
  return (
    <>
      <main className={styles.page}>
        <PeopleHeader venue={venue} cuisine={cuisine} />
        <SelectedVenue venue={venue} />
        <PeopleSection title={`A soft spot for ${venue.name}`} caption="A shared interest in your selected venue." people={peopleWhoLikeVenue(venue)} venue={venue} interestLabel="Likes this venue" />
        <PeopleSection title={`${cuisine} is their love language`} caption="The same cuisine, a new person to discover." people={peopleWhoShareCuisine(venue)} venue={venue} interestLabel={`Likes ${cuisine} food`} />
        <p className={styles.footnote}>
          <img src="/icons/lock.svg" alt="" width={15} height={15} />
          A shared taste is just a starting point — not a mutual match or a date reservation.
        </p>
      </main>
      <BottomNav active="discover" />
    </>
  );
}

// Back link, step progress and intro text at the top of the screen
function PeopleHeader({ venue, cuisine }: { venue: Venue; cuisine: string }) {
  return (
    <>
      <Link href="/a" className={styles.backLink}>
        <img src="/icons/arrow-left.svg" alt="" width={18} height={18} />
        DISCOVER
      </Link>
      <div className={styles.steps}>
        <span className={styles.stepDone}>1&nbsp;&nbsp;Venue selected</span>
        <img src="/icons/arrow-right-muted.svg" alt="" width={14} height={14} />
        <span className={styles.stepCurrent}>2&nbsp;&nbsp;Discover people</span>
      </div>
      <header className={styles.intro}>
        <h1 className={styles.headline}>A place in common. A taste for connection.</h1>
        <p className={styles.subtitle}>Meet people who like {venue.name}, or share your love of {cuisine} food.</p>
      </header>
    </>
  );
}

function SelectedVenue({ venue }: VenuePeopleProps) {
  return (
    <article className={styles.venueSummary}>
      <div className={styles.venuePhoto}>
        <VenuePhoto venue={venue} />
        <span className={styles.moodLabel}>{venue.mood}</span>
      </div>
      <div className={styles.venueText}>
        <div className={styles.nameRow}>
          <h2 className={styles.venueName}>{venue.name}</h2>
          <span className={styles.meta}>{venue.distanceKm} km</span>
        </div>
        <p className={styles.meta}>{venue.typeLabel} · {venue.neighborhood} · {venue.price}</p>
        <p className={styles.venueDescription}>{venue.description}</p>
      </div>
    </article>
  );
}

interface PeopleSectionProps {
  title: string;
  caption: string;
  people: Person[];
  venue: Venue;
  interestLabel: string;
}

function PeopleSection({ title, caption, people, venue, interestLabel }: PeopleSectionProps) {
  // A cuisine can have no one beyond the venue's fans; an empty heading would look broken, so the section is skipped
  if (people.length === 0) {
    return null;
  }
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>{title}</h2>
        <span className={styles.meta}>{people.length} {people.length === 1 ? "profile" : "profiles"}</span>
      </div>
      <p className={styles.meta}>{caption}</p>
      {people.map((person) => <PersonCard key={person.id} person={person} venue={venue} interestLabel={interestLabel} />)}
    </section>
  );
}
