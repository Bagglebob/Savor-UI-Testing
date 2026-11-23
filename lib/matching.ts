import { people, type Person, type Venue } from "@/lib/data";

// "A soft spot for …": people who listed this exact venue
export function peopleWhoLikeVenue(venue: Venue): Person[] {
  return people.filter((person) => person.likedVenueIds.includes(venue.id));
}

// "… is their love language": same cuisine, but not already shown in the list above
export function peopleWhoShareCuisine(venue: Venue): Person[] {
  return people.filter((person) => {
    const likesThisVenue = person.likedVenueIds.includes(venue.id);
    const sharesCuisine = person.cuisines.includes(venue.cuisine);
    return sharesCuisine && !likesThisVenue;
  });
}
