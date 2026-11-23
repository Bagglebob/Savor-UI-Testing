import { notFound } from "next/navigation";
import { findPerson, people } from "@/lib/data";
import Conversation from "./Conversation";

// One page per person in the data, built in advance like the venue pages
export function generateStaticParams() {
  return people.map((person) => ({ personId: person.id }));
}

export default async function ConversationPage({ params }: PageProps<"/a/messages/[personId]">) {
  const { personId } = await params;
  const person = findPerson(personId);
  if (!person) {
    notFound();
  }
  return <Conversation person={person} />;
}
