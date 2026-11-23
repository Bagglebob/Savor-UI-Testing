import { notFound } from "next/navigation";
import { findVenue, venues } from "@/lib/data";
import VenuePeople from "./VenuePeople";

// Every venue is known ahead of time, so all 11 pages are built in advance and open instantly
export function generateStaticParams() {
  return venues.map((venue) => ({ venueId: venue.id }));
}

export default async function VenuePage({ params }: PageProps<"/a/venue/[venueId]">) {
  const { venueId } = await params;
  const venue = findVenue(venueId);
  if (!venue) {
    notFound();
  }
  return <VenuePeople venue={venue} />;
}
