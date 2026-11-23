import type { KindFilter } from "@/lib/venueFilters";
import styles from "../discover.module.css";

interface KindChipsProps {
  kind: KindFilter;
  cuisineCount: number;
  filtersOpen: boolean;
  onKindChange: (kind: KindFilter) => void;
  onToggleFilters: () => void;
}

const KIND_CHIPS: { kind: KindFilter; label: string; icon: string | null }[] = [
  { kind: "all", label: "All spots", icon: null },
  { kind: "dinner", label: "Dinner", icon: "/icons/utensils.svg" },
  { kind: "drinks", label: "Drinks", icon: "/icons/wine.svg" },
];

export default function KindChips(props: KindChipsProps) {
  // Show how many cuisines are picked, so people can tell a filter is on even when the panel is closed
  const filtersLabel = props.cuisineCount > 0 ? `Filters (${props.cuisineCount})` : "Filters";
  const filtersActive = props.filtersOpen || props.cuisineCount > 0;
  return (
    <div className={styles.chipRow}>
      {KIND_CHIPS.map((chip) => (
        <button key={chip.kind} className={chip.kind === props.kind ? styles.chipActive : styles.chip} onClick={() => props.onKindChange(chip.kind)}>
          {chip.icon && <img src={chip.icon} alt="" width={14} height={14} />}
          {chip.label}
        </button>
      ))}
      <button className={filtersActive ? styles.chipActive : styles.chip} onClick={props.onToggleFilters} aria-expanded={props.filtersOpen}>
        <img src="/icons/sliders-horizontal.svg" alt="" width={14} height={14} />
        {filtersLabel}
      </button>
    </div>
  );
}
