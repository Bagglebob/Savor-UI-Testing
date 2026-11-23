import { findSentRequest, invitationFrom, responseFor } from "@/lib/actions";
import { people, type Person } from "@/lib/data";
import type { AppState, ResponseStatus } from "@/lib/store";

export interface ConversationSummary {
  person: Person;
  preview: string;
  badge: string;
}

// Wording for the status pill, taken from the Figma request states
export const STATUS_LABELS: Record<ResponseStatus, string> = {
  awaiting: "Awaiting you",
  accepted: "Accepted",
  declined: "Declined",
  "time-proposed": "Time proposed",
};

function summarise(state: AppState, person: Person): ConversationSummary | null {
  const invitation = invitationFrom(person.id);
  const request = findSentRequest(state, person.id);
  const chat = state.messages.filter((message) => message.personId === person.id);
  if (!invitation && !request && chat.length === 0) {
    return null;
  }
  // Latest chat line first; otherwise the invitation or request message, so the row is never empty
  const lastLine = chat.length > 0 ? chat[chat.length - 1].text : invitation?.message ?? request?.message ?? "";
  const badge = invitation ? STATUS_LABELS[responseFor(state, invitation.id).status] : request ? "Request sent" : "";
  return { person, preview: lastLine, badge };
}

// Only people the tester has some contact with appear in Messages
export function listConversations(state: AppState): ConversationSummary[] {
  const summaries = people.map((person) => summarise(state, person));
  return summaries.filter((summary): summary is ConversationSummary => summary !== null);
}
