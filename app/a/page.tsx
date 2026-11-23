"use client";

import { useState } from "react";
import BottomNav from "@/components/BottomNav";
import { venues } from "@/lib/data";
import { DEFAULT_FILTERS, filterVenues, toggleCuisine, type VenueFilters } from "@/lib/venueFilters";
import CuisinePanel from "./_components/CuisinePanel";
import KindChips from "./_components/KindChips";
import LocationBar from "./_components/LocationBar";
import VenueResults from "./_components/VenueResults";
import styles from "./discover.module.css";

// Prototype A (venue-first): the Discover screen, where people pick a place before seeing anyone
export default function DiscoverPage() {
  const [filters, setFilters] = useState<VenueFilters>(DEFAULT_FILTERS);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const visibleVenues = filterVenues(venues, filters);

  return (
    <>
      <main className={styles.page}>
        <DiscoverIntro />
        <LocationBar maxDistanceKm={filters.maxDistanceKm} onDistanceChange={(km) => setFilters({ ...filters, maxDistanceKm: km })} />
        <KindChips kind={filters.kind} cuisineCount={filters.cuisines.length} filtersOpen={filtersOpen} onKindChange={(kind) => setFilters({ ...filters, kind })} onToggleFilters={() => setFiltersOpen(!filtersOpen)} />
        {filtersOpen && <CuisinePanel selected={filters.cuisines} onToggle={(id) => setFilters({ ...filters, cuisines: toggleCuisine(filters.cuisines, id) })} onClear={() => setFilters({ ...filters, cuisines: [] })} />}
        <VenueResults visibleVenues={visibleVenues} totalCount={venues.length} onResetFilters={() => setFilters(DEFAULT_FILTERS)} />
      </main>
      <BottomNav active="discover" />
    </>
  );
}

function DiscoverIntro() {
  return (
    <header className={styles.intro}>
      <p className={styles.screenLabel}>DISCOVER</p>
      <h1 className={styles.headline}>A good date starts with a great place.</h1>
      <p className={styles.subtitle}>Pick a spot you’d love. Then meet someone who shares your taste.</p>
    </header>
  );
}
