import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      // No sign-in exists in this phase, so the endpoint is open: the handler validates and caps its input.
      POST: async ({ request }) => {
        const { answerChat } = await import("@/lib/chat/assistant.server");
        return answerChat(request);
      },
    },
  },
});
