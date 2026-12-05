import { useLocation, useSearch } from "@tanstack/react-router";
import { useCallback, useMemo, useRef, useState } from "react";
import type { ReactElement, ReactNode } from "react";

import { findBundle } from "@/lib/audit/bundles";
import { requestReply } from "@/lib/chat/client";
import { CHAT_ERROR_MESSAGE, MAX_MESSAGE_LENGTH, MAX_MESSAGES } from "@/lib/chat/protocol";
import type { ChatRequest } from "@/lib/chat/protocol";

import { ChatContext } from "./chat-context";
import type { ChatMessage, ChatState, ChatStatus } from "./chat-context";

// The bundle the assistant may talk about: only the one whose results are on screen.
function useVisibleBundleId(): string | undefined {
  const pathname = useLocation({ select: (location) => location.pathname });
  const search = useSearch({ strict: false });
  if (pathname !== "/workbench" || search.view !== "results" || search.bundle === undefined) {
    return undefined;
  }
  return findBundle(search.bundle)?.id;
}

export function ChatProvider({ children }: { readonly children: ReactNode }): ReactElement {
  const bundleId = useVisibleBundleId();
  const [isOpen, setOpen] = useState(false);
  const [messages, setMessages] = useState<ReadonlyArray<ChatMessage>>([]);
  const [status, setStatus] = useState<ChatStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | undefined>();
  const [draft, setDraft] = useState("");
  const [attachedFindingId, setAttachedFindingId] = useState<string | undefined>();
  const abortRef = useRef<AbortController | undefined>(undefined);

  const ask = useCallback(
    async (question: string): Promise<void> => {
      const history: ReadonlyArray<ChatMessage> = [
        ...messages,
        { id: crypto.randomUUID(), role: "user", text: question },
      ];
      const replyId = crypto.randomUUID();
      const controller = new AbortController();
      abortRef.current = controller;
      let reply = "";

      setMessages(history);
      setDraft("");
      setErrorMessage(undefined);
      setStatus("waiting");

      const request: ChatRequest = {
        messages: history.slice(-MAX_MESSAGES).map(({ role, text }) => ({ role, text })),
      };
      if (bundleId !== undefined) {
        request.bundleId = bundleId;
        if (attachedFindingId !== undefined) {
          request.findingId = attachedFindingId;
        }
      }

      const outcome = await requestReply(request, controller.signal, (delta) => {
        reply += delta;
        setStatus("streaming");
        setMessages([...history, { id: replyId, role: "assistant", text: reply }]);
      });

      if (outcome.kind === "error") {
        setErrorMessage(CHAT_ERROR_MESSAGE[outcome.code]);
      }
      if (reply === "" && outcome.kind !== "done") {
        // Nothing was answered: put the question back in the box instead of leaving it orphaned.
        setMessages(history.slice(0, -1));
        setDraft(question);
      } else {
        setAttachedFindingId(undefined);
      }
      setStatus("idle");
    },
    [attachedFindingId, bundleId, messages],
  );

  const send = useCallback(
    (text: string): void => {
      const question = text.trim().slice(0, MAX_MESSAGE_LENGTH);
      if (question === "" || status !== "idle") {
        return;
      }
      void ask(question);
    },
    [ask, status],
  );

  const stop = useCallback((): void => {
    abortRef.current?.abort();
  }, []);

  const startNewChat = useCallback((): void => {
    abortRef.current?.abort();
    setMessages([]);
    setErrorMessage(undefined);
    setDraft("");
    setAttachedFindingId(undefined);
  }, []);

  const askAboutFinding = useCallback((findingId: string): void => {
    setAttachedFindingId(findingId);
    setOpen(true);
  }, []);

  const detachFinding = useCallback((): void => {
    setAttachedFindingId(undefined);
  }, []);

  const value = useMemo<ChatState>(
    () => ({
      isOpen,
      messages,
      status,
      errorMessage,
      draft,
      bundleId,
      attachedFindingId: bundleId === undefined ? undefined : attachedFindingId,
      setOpen,
      setDraft,
      send,
      stop,
      startNewChat,
      askAboutFinding,
      detachFinding,
    }),
    [
      askAboutFinding,
      attachedFindingId,
      bundleId,
      detachFinding,
      draft,
      errorMessage,
      isOpen,
      messages,
      send,
      startNewChat,
      status,
    ],
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}
