import { DISTANCE_OPTIONS_KM } from "@/lib/venueFilters";
import styles from "../discover.module.css";

interface LocationBarProps {
  maxDistanceKm: number;
  onDistanceChange: (distanceKm: number) => void;
}

// A native <select> sits under the styled pill, so the phone shows its own picker when tapped
export default function LocationBar({ maxDistanceKm, onDistanceChange }: LocationBarProps) {
  return (
    <div className={styles.locationBar}>
      <img src="/icons/map-pin.svg" alt="" width={18} height={18} />
      <div className={styles.locationText}>
        <p className={styles.city}>San Francisco</p>
        <p className={styles.locationHint}>Near you · distance from you</p>
      </div>
      <label className={styles.distancePill}>
        <span>{maxDistanceKm} km</span>
        <img src="/icons/chevron-down.svg" alt="" width={12} height={12} />
        <select
          className={styles.hiddenSelect}
          aria-label="Maximum distance"
          value={maxDistanceKm}
          onChange={(event) => onDistanceChange(Number(event.target.value))}
        >
          {DISTANCE_OPTIONS_KM.map((km) => (
            <option key={km} value={km}>Within {km} km</option>
          ))}
        </select>
      </label>
    </div>
  );
}
