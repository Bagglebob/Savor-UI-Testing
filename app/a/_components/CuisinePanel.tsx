import { cuisines, type CuisineId } from "@/lib/data";
import styles from "../discover.module.css";

interface CuisinePanelProps {
  selected: CuisineId[];
  onToggle: (cuisineId: CuisineId) => void;
  onClear: () => void;
}

// Opened by the "Filters" chip; the Figma file has no design for this, so it reuses the chip style
export default function CuisinePanel({ selected, onToggle, onClear }: CuisinePanelProps) {
  return (
    <div className={styles.cuisinePanel}>
      <div className={styles.panelHeader}>
        <p className={styles.panelTitle}>Cuisine</p>
        {selected.length > 0 && (
          <button className={styles.textButton} onClick={onClear}>Clear</button>
        )}
      </div>
      <div className={styles.chipWrap}>
        {cuisines.map((cuisine) => (
          <button
            key={cuisine.id}
            className={selected.includes(cuisine.id) ? styles.chipActive : styles.chip}
            aria-pressed={selected.includes(cuisine.id)}
            onClick={() => onToggle(cuisine.id)}
          >
            {cuisine.name}
          </button>
        ))}
      </div>
    </div>
  );
}
