import cuisinesJson from "@/data/cuisines.json";
import invitationsJson from "@/data/invitations.json";
import peopleJson from "@/data/people.json";
import venuesJson from "@/data/venues.json";

export type CuisineId = "italian" | "japanese" | "mexican" | "indian" | "thai";
export type VenueKind = "dinner" | "drinks";

export interface Cuisine {
  id: CuisineId;
  name: string;
}

export interface Venue {
  id: string;
  name: string;
  cuisine: CuisineId;
  kind: VenueKind;
  typeLabel: string;
  neighborhood: string;
  price: string;
  distanceKm: number;
  mood: string;
  description: string;
  soundNote: string;
  photo: string;
}

export interface Person {
  id: string;
  name: string;
  age: number;
  bio: string;
  cuisines: CuisineId[];
  likedVenueIds: string[];
  distanceKm: number;
  dateIdea: string;
  askMeAbout: string;
  photo: string;
}

export interface Invitation {
  id: string;
  fromPersonId: string;
  venueId: string;
  date: string;
  time: string;
  message: string;
  status: string;
}

// The JSON files are shared with the other prototypes, so they stay plain JSON and get their types here
export const cuisines = cuisinesJson as Cuisine[];
export const venues = venuesJson as Venue[];
export const people = peopleJson as Person[];
export const invitations = invitationsJson as Invitation[];

export function findVenue(venueId: string): Venue | undefined {
  return venues.find((venue) => venue.id === venueId);
}

export function findPerson(personId: string): Person | undefined {
  return people.find((person) => person.id === personId);
}

export function cuisineName(cuisineId: CuisineId): string {
  const cuisine = cuisines.find((item) => item.id === cuisineId);
  return cuisine ? cuisine.name : cuisineId;
}

// Data paths are relative ("photos/venues/x.jpg") so other prototypes can use them; the web app serves them from the site root
export function photoUrl(photoPath: string): string {
  return "/" + photoPath;
}
