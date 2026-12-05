import { ArrowUp, FileSearch, Plus, Square, X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { KeyboardEvent, ReactElement } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { BrandMark } from "@/components/brand-mark";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { findBundle, findFinding } from "@/lib/audit/bundles";
import type { TradeBundle } from "@/lib/audit/types";

import { useChat } from "./chat-context";
import type { ChatMessage } from "./chat-context";

const GENERAL_QUESTIONS: ReadonlyArray<string> = [
  "What does UCP 600 Article 14(d) mean in simple words?",
  "How does the 10% tolerance work when an LC says “about”?",
  "How many days do I have to present documents after shipment?",
  "এলসি ডিসক্রিপেন্সি ফি কী এবং কীভাবে এড়ানো যায়?",
];

const AUDIT_QUESTIONS: ReadonlyArray<string> = [
  "What should I fix first?",
  "Explain the critical findings in simple words",
  "Draft a short message to the other party about the critical findings",
  "সমস্যাগুলো বাংলায় বুঝিয়ে দিন",
];

function MessageBubble({ message }: { readonly message: ChatMessage }): ReactElement {
  if (message.role === "user") {
    return (
      <div className="flex justify-end">
        <p className="max-w-[85%] rounded-lg bg-ink px-3 py-2 text-sm whitespace-pre-wrap text-ink-foreground">
          {message.text}
        </p>
      </div>
    );
  }
  return (
    <div className="chat-markdown text-foreground" data-testid="assistant-message">
      <Markdown remarkPlugins={[remarkGfm]}>{message.text}</Markdown>
    </div>
  );
}

function EmptyState({ bundle }: { readonly bundle: TradeBundle | undefined }): ReactElement {
  const chat = useChat();
  const questions = bundle === undefined ? GENERAL_QUESTIONS : AUDIT_QUESTIONS;

  return (
    <div className="flex flex-col gap-4 pt-4">
      <BrandMark className="size-10" />
      <div>
        <p className="text-base font-semibold">Ask about trade documents and LC rules</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {bundle === undefined
            ? "I can explain UCP 600, tolerances, presentation periods and HS codes. Open an audit's results and I can explain its findings too."
            : "I can see the findings of the audit you have open and explain what to fix and why."}
        </p>
      </div>
      <ul className="flex flex-col gap-2">
        {questions.map((question) => (
          <li key={question}>
            <button
              type="button"
              className="w-full rounded-md border border-border bg-card px-3 py-2 text-left text-sm transition-colors hover:border-primary hover:bg-accent"
              onClick={() => {
                chat.send(question);
              }}
            >
              {question}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Composer({ bundle }: { readonly bundle: TradeBundle | undefined }): ReactElement {
  const chat = useChat();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const isBusy = chat.status !== "idle";
  const attached =
    bundle === undefined || chat.attachedFindingId === undefined
      ? undefined
      : findFinding(bundle, chat.attachedFindingId);

  useEffect(() => {
    if (chat.isOpen && chat.status === "idle") {
      textareaRef.current?.focus();
    }
  }, [chat.isOpen, chat.status, chat.attachedFindingId]);

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>): void => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      chat.send(chat.draft);
    }
  };

  return (
    <form
      className="border-t border-border bg-card px-4 pt-3 pb-4"
      onSubmit={(event) => {
        event.preventDefault();
        chat.send(chat.draft);
      }}
    >
      {chat.errorMessage === undefined ? null : (
        <p
          role="alert"
          className="mb-3 rounded-md border border-critical bg-critical-soft px-3 py-2 text-sm text-foreground"
        >
          {chat.errorMessage}
        </p>
      )}
      {attached === undefined ? null : (
        <div className="mb-2 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 rounded-md border border-border bg-muted px-2 py-1.5 text-xs">
          <FileSearch className="size-3.5 text-primary" aria-hidden="true" />
          <span className="truncate">Asking about: {attached.title}</span>
          <button
            type="button"
            aria-label="Remove attached finding"
            className="rounded-sm p-0.5 text-muted-foreground hover:text-foreground"
            onClick={chat.detachFinding}
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
      <div className="rounded-md border border-input bg-background focus-within:border-primary focus-within:ring-3 focus-within:ring-ring/20">
        <textarea
          ref={textareaRef}
          aria-label="Your question"
          rows={2}
          value={chat.draft}
          placeholder="Ask a question in English or বাংলা"
          className="block max-h-40 min-h-16 w-full resize-none bg-transparent px-3 pt-2.5 text-sm outline-hidden placeholder:text-muted-foreground"
          onChange={(event) => {
            chat.setDraft(event.target.value);
          }}
          onKeyDown={handleKeyDown}
        />
        <div className="flex items-center justify-end px-2 pb-2">
          {isBusy ? (
            <Button
              type="button"
              size="icon"
              variant="secondary"
              className="size-8"
              onClick={chat.stop}
            >
              <Square className="size-3.5" aria-hidden="true" />
              <span className="sr-only">Stop the reply</span>
            </Button>
          ) : (
            <Button
              type="submit"
              size="icon"
              className="size-8"
              disabled={chat.draft.trim() === ""}
            >
              <ArrowUp className="size-4" aria-hidden="true" />
              <span className="sr-only">Send question</span>
            </Button>
          )}
        </div>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
        The assistant explains and advises. Verdicts always come from the rule engine — it never
        recalculates amounts or changes a verdict.
      </p>
    </form>
  );
}

function Transcript({ bundle }: { readonly bundle: TradeBundle | undefined }): ReactElement {
  const chat = useChat();
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [chat.messages, chat.status]);

  return (
    <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4" aria-live="polite">
      {chat.messages.length === 0 ? (
        <EmptyState bundle={bundle} />
      ) : (
        <div className="flex flex-col gap-4">
          {chat.messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
        </div>
      )}
      {chat.status === "waiting" ? (
        <p className="mt-4 animate-pulse text-sm text-muted-foreground">Reading the rules…</p>
      ) : null}
      <div ref={endRef} />
    </div>
  );
}

// The assistant: a launcher fixed to the corner and the chat panel it opens.
export function ChatPanel(): ReactElement {
  const chat = useChat();
  const bundle = chat.bundleId === undefined ? undefined : findBundle(chat.bundleId);

  return (
    <>
      {chat.isOpen ? null : (
        <button
          type="button"
          className="fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full border border-border bg-card py-2 pr-4 pl-2 text-sm font-medium shadow-lg transition-colors hover:border-primary"
          onClick={() => {
            chat.setOpen(true);
          }}
        >
          <BrandMark className="size-7 rounded-full" />
          Ask AuditDock
        </button>
      )}
      <Sheet open={chat.isOpen} onOpenChange={chat.setOpen}>
        <SheetContent
          side="right"
          className="flex h-dvh w-full flex-col gap-0 p-0 sm:max-w-md"
          aria-describedby="chat-scope"
        >
          <SheetHeader className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 space-y-0 border-b border-border px-4 py-3 pr-12 text-left">
            <BrandMark className="row-span-2 size-9" />
            <SheetTitle className="text-base">AuditDock Assistant</SheetTitle>
            <SheetDescription id="chat-scope" className="truncate text-xs">
              {bundle === undefined
                ? "General trade and LC questions"
                : `Looking at: ${bundle.name}`}
            </SheetDescription>
          </SheetHeader>
          {chat.messages.length === 0 ? null : (
            <div className="flex justify-end border-b border-border px-4 py-1.5">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-7"
                onClick={chat.startNewChat}
              >
                <Plus className="size-3.5" aria-hidden="true" />
                New chat
              </Button>
            </div>
          )}
          <Transcript bundle={bundle} />
          <Composer bundle={bundle} />
        </SheetContent>
      </Sheet>
    </>
  );
}
