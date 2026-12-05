import { z } from "zod";

export const MAX_MESSAGES = 40;
export const MAX_MESSAGE_LENGTH = 4000;

const chatMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  text: z
    .string()
    .min(1)
    .max(MAX_MESSAGE_LENGTH * 4),
});

/** What the browser posts to /api/chat: the whole conversation and which audit is on screen. */
export const chatRequestSchema = z.object({
  messages: z.array(chatMessageSchema).min(1).max(MAX_MESSAGES),
  bundleId: z.string().max(40).optional(),
  findingId: z.string().max(80).optional(),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;

export const CHAT_ERROR_CODES = ["out_of_credits", "busy", "bad_request", "unavailable"] as const;

export type ChatErrorCode = (typeof CHAT_ERROR_CODES)[number];

/** One line of the newline-delimited JSON reply stream. */
export const chatStreamLineSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("delta"), text: z.string() }),
  z.object({ type: z.literal("error"), code: z.enum(CHAT_ERROR_CODES) }),
  z.object({ type: z.literal("done") }),
]);

export type ChatStreamLine = z.infer<typeof chatStreamLineSchema>;

/** The JSON body of a reply that failed before streaming began. */
export const chatFailureSchema = z.object({ code: z.enum(CHAT_ERROR_CODES) });

export const CHAT_ERROR_MESSAGE: Readonly<Record<ChatErrorCode, string>> = {
  out_of_credits:
    "The assistant has run out of AI credits. Add credits in your Lovable workspace, then ask again.",
  busy: "The assistant is busy right now. Wait a moment, then ask again.",
  bad_request: "That message could not be sent. Try a shorter question or start a new chat.",
  unavailable: "The assistant is unavailable right now. Please try again in a moment.",
};
