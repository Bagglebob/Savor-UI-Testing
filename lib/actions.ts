"use client";

import { invitations, type Invitation } from "@/lib/data";
import { updateState, type AppState, type InvitationResponse, type SentRequest } from "@/lib/store";

const AWAITING: InvitationResponse = { status: "awaiting", proposedDate: null, proposedTime: null };

function newId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.round(Math.random() * 1000)}`;
}

// "10:46" style, matching the timestamps on the chat bubbles in Figma
function clockTime(): string {
  const now = new Date();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return `${now.getHours()}:${minutes}`;
}

export function sendRequest(draft: Omit<SentRequest, "id">): void {
  const request: SentRequest = { ...draft, id: newId("request") };
  updateState((state) => ({ ...state, sentRequests: [...state.sentRequests, request] }));
}

export function undoRequest(requestId: string): void {
  updateState((state) => ({
    ...state,
    sentRequests: state.sentRequests.filter((request) => request.id !== requestId),
  }));
}

export function respondToInvitation(invitationId: string, response: InvitationResponse): void {
  updateState((state) => ({ ...state, responses: { ...state.responses, [invitationId]: response } }));
}

export function sendChatMessage(personId: string, text: string): void {
  const message = { id: newId("message"), personId, from: "me" as const, text, time: clockTime() };
  updateState((state) => ({ ...state, messages: [...state.messages, message] }));
}

// Invitations nobody has answered yet count as "awaiting"
export function responseFor(state: AppState, invitationId: string): InvitationResponse {
  return state.responses[invitationId] ?? AWAITING;
}

export function findSentRequest(state: AppState, personId: string): SentRequest | undefined {
  return state.sentRequests.find((request) => request.personId === personId);
}

export function invitationFrom(personId: string): Invitation | undefined {
  return invitations.find((invitation) => invitation.fromPersonId === personId);
}

// Drives the red number on the Messages tab
export function awaitingCount(state: AppState): number {
  const unanswered = invitations.filter((invitation) => responseFor(state, invitation.id).status === "awaiting");
  return unanswered.length;
}
