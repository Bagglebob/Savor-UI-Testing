import type { ChatMessage } from "@/lib/store";

// The chat that is already in Sofia's conversation when a session starts, copied from the Figma "Messages · Sofia" frame
export const SEED_MESSAGES: ChatMessage[] = [
  {
    id: "seed-sofia-1",
    personId: "sofia",
    from: "me",
    text: "Hi Sofia! Juniper looks lovely. What’s your go-to order?",
    time: "10:46",
  },
  {
    id: "seed-sofia-2",
    personId: "sofia",
    from: "them",
    text: "The handmade ravioli, every time. No rush on the plan — happy to chat first!",
    time: "10:48",
  },
];
