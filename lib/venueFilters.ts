import type { CuisineId, Venue } from "@/lib/data";

export type KindFilter = "all" | "dinner" | "drinks";

export interface VenueFilters {
  kind: KindFilter;
  maxDistanceKm: number;
  cuisines: CuisineId[];
}

// Same distance steps as the guided-conversation prototype, plus the 25 km default shown in Figma
export const DISTANCE_OPTIONS_KM = [2, 5, 10, 25];

export const DEFAULT_FILTERS: VenueFilters = {
  kind: "all",
  maxDistanceKm: 25,
  cuisines: [],
};

// A venue is shown only if it passes all three filters
function venueMatches(venue: Venue, filters: VenueFilters): boolean {
  const kindMatches = filters.kind === "all" || venue.kind === filters.kind;
  const isCloseEnough = venue.distanceKm <= filters.maxDistanceKm;
  const noCuisineChosen = filters.cuisines.length === 0;
  const cuisineMatches = noCuisineChosen || filters.cuisines.includes(venue.cuisine);
  return kindMatches && isCloseEnough && cuisineMatches;
}

// Nearest first, because distance is the main thing people compare when picking a date spot
export function filterVenues(allVenues: Venue[], filters: VenueFilters): Venue[] {
  const matching = allVenues.filter((venue) => venueMatches(venue, filters));
  return matching.sort((first, second) => first.distanceKm - second.distanceKm);
}

export function toggleCuisine(selected: CuisineId[], cuisineId: CuisineId): CuisineId[] {
  const isSelected = selected.includes(cuisineId);
  if (isSelected) {
    return selected.filter((id) => id !== cuisineId);
  }
  return [...selected, cuisineId];
}
