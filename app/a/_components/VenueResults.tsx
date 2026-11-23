import type { Venue } from "@/lib/data";
import VenueCard from "./VenueCard";
import styles from "../discover.module.css";

interface VenueResultsProps {
  visibleVenues: Venue[];
  totalCount: number;
  onResetFilters: () => void;
}

export default function VenueResults({ visibleVenues, totalCount, onResetFilters }: VenueResultsProps) {
  const nothingMatches = visibleVenues.length === 0;
  return (
    <section className={styles.results}>
      <div className={styles.steps}>
        <span className={styles.stepCurrent}>1&nbsp;&nbsp;Choose a venue</span>
        <img src="/icons/arrow-right-muted.svg" alt="" width={14} height={14} />
        <span className={styles.stepNext}>2&nbsp;&nbsp;Discover people</span>
      </div>
      <div>
        <h2 className={styles.sectionTitle}>Your kind of places</h2>
        <p className={styles.resultCount}>Showing {visibleVenues.length} of {totalCount} places, nearest first.</p>
      </div>
      {nothingMatches ? <EmptyResults onResetFilters={onResetFilters} /> : visibleVenues.map((venue) => <VenueCard key={venue.id} venue={venue} />)}
      <p className={styles.reassurance}>
        <img src="/icons/lock.svg" alt="" width={15} height={15} />
        People come after the place. Choose a venue to discover who’d love to meet you there.
      </p>
    </section>
  );
}

// Without this, a too-strict filter would leave a blank page and testers would think the app broke
function EmptyResults({ onResetFilters }: { onResetFilters: () => void }) {
  return (
    <div className={styles.emptyResults}>
      <p>No places match these filters.</p>
      <button className={styles.textButton} onClick={onResetFilters}>Reset filters</button>
    </div>
  );
}
