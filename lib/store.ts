"use client";

import { useSyncExternalStore } from "react";
import { SEED_MESSAGES } from "@/lib/seedChats";

export type ResponseStatus = "awaiting" | "accepted" | "declined" | "time-proposed";

export interface SentRequest {
  id: string;
  personId: string;
  venueId: string;
  date: string;
  time: string;
  message: string;
}

export interface InvitationResponse {
  status: ResponseStatus;
  proposedDate: string | null;
  proposedTime: string | null;
}

export interface ChatMessage {
  id: string;
  personId: string;
  from: "me" | "them";
  text: string;
  time: string;
}

export interface AppState {
  sentRequests: SentRequest[];
  responses: Record<string, InvitationResponse>;
  messages: ChatMessage[];
}

// Version in the key so a future change to the state shape doesn't read old, incompatible data
const STORAGE_KEY = "savor-state-v1";

export const INITIAL_STATE: AppState = { sentRequests: [], responses: {}, messages: SEED_MESSAGES };

let currentState = INITIAL_STATE;
let loadedFromStorage = false;
const listeners = new Set<() => void>();

// Read saved state the first time it is needed, so a page reload doesn't lose a tester's progress
function loadOnce(): void {
  if (loadedFromStorage) {
    return;
  }
  loadedFromStorage = true;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      currentState = JSON.parse(saved) as AppState;
    }
  } catch {
    // Storage can be blocked (e.g. private browsing); the app then just starts fresh each time
  }
}

function getSnapshot(): AppState {
  loadOnce();
  return currentState;
}

// The server has no browser storage, so it always renders the starting state
function getServerSnapshot(): AppState {
  return INITIAL_STATE;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function updateState(change: (state: AppState) => AppState): void {
  loadOnce();
  currentState = change(currentState);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(currentState));
  } catch {
    // Same as above: without storage the change still applies until the page is closed
  }
  listeners.forEach((listener) => listener());
}

// Every screen reads state through this hook, so a change on one screen shows up on all the others
export function useAppState(): AppState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

// Used between test participants so each one starts from the same point
export function resetState(): void {
  updateState(() => INITIAL_STATE);
}
