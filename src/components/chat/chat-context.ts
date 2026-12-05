import { createContext, useContext } from "react";

export interface ChatMessage {
  readonly id: string;
  readonly role: "user" | "assistant";
  readonly text: string;
}

export type ChatStatus = "idle" | "waiting" | "streaming";

export interface ChatState {
  readonly isOpen: boolean;
  readonly messages: ReadonlyArray<ChatMessage>;
  readonly status: ChatStatus;
  readonly errorMessage: string | undefined;
  readonly draft: string;
  /** The sample bundle whose results are on screen, when there is one. */
  readonly bundleId: string | undefined;
  readonly attachedFindingId: string | undefined;
  readonly setOpen: (open: boolean) => void;
  readonly setDraft: (draft: string) => void;
  readonly send: (text: string) => void;
  readonly stop: () => void;
  readonly startNewChat: () => void;
  readonly askAboutFinding: (findingId: string) => void;
  readonly detachFinding: () => void;
}

export const ChatContext = createContext<ChatState | undefined>(undefined);

export function useChat(): ChatState {
  const chat = useContext(ChatContext);
  if (chat === undefined) {
    throw new Error("useChat must be used inside ChatProvider");
  }
  return chat;
}
