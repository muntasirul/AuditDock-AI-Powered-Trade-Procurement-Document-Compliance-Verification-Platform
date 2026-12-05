import { GatewayError, streamResponse } from "@lovable.dev/ai-gateway";

import { buildInstructions } from "./context";
import { chatRequestSchema } from "./protocol";
import type { ChatErrorCode, ChatRequest, ChatStreamLine } from "./protocol";

const HTTP_STATUS: Readonly<Record<ChatErrorCode, number>> = {
  out_of_credits: 402,
  busy: 429,
  bad_request: 400,
  unavailable: 503,
};

function errorCodeFor(error: Error): ChatErrorCode {
  if (error instanceof GatewayError) {
    if (error.code === "payment_required") {
      return "out_of_credits";
    }
    if (error.code === "rate_limited") {
      return "busy";
    }
  }
  return "unavailable";
}

function failure(code: ChatErrorCode): Response {
  return Response.json(
    { code },
    { status: HTTP_STATUS[code], headers: { "Cache-Control": "no-store" } },
  );
}

async function readChatRequest(request: Request): Promise<ChatRequest | undefined> {
  try {
    const parsed = chatRequestSchema.safeParse(await request.json());
    return parsed.success ? parsed.data : undefined;
  } catch {
    return undefined;
  }
}

function openModelStream(chat: ChatRequest, signal: AbortSignal) {
  return streamResponse(
    {
      model: "openai/gpt-6-astra",
      instructions: buildInstructions(chat.bundleId, chat.findingId),
      input: chat.messages.map((message) => ({ role: message.role, content: message.text })),
      reasoning: { effort: "low" },
    },
    { signal },
  );
}

type ModelStream = Awaited<ReturnType<typeof openModelStream>>;

// Re-encodes the model's native events as the app's newline-delimited JSON lines.
function toLineStream(events: ModelStream, signal: AbortSignal): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  const encode = (line: ChatStreamLine): Uint8Array => encoder.encode(`${JSON.stringify(line)}\n`);
  let open = true;

  const pump = async (controller: ReadableStreamDefaultController<Uint8Array>): Promise<void> => {
    try {
      for await (const event of events) {
        if (open && "type" in event && event.type === "response.output_text.delta") {
          controller.enqueue(encode({ type: "delta", text: event.delta }));
        }
      }
      if (open) {
        controller.enqueue(encode({ type: "done" }));
      }
    } catch (error) {
      if (open && !signal.aborted && error instanceof Error) {
        controller.enqueue(encode({ type: "error", code: errorCodeFor(error) }));
      }
    }
    if (open) {
      open = false;
      controller.close();
    }
  };

  return new ReadableStream<Uint8Array>({
    start(controller) {
      void pump(controller);
    },
    cancel() {
      open = false;
    },
  });
}

// Answers POST /api/chat with a stream of reply text, or a JSON failure when the reply cannot start.
export async function answerChat(request: Request): Promise<Response> {
  const chat = await readChatRequest(request);
  if (chat === undefined) {
    return failure("bad_request");
  }

  try {
    const events = await openModelStream(chat, request.signal);
    return new Response(toLineStream(events, request.signal), {
      headers: {
        "Content-Type": "application/x-ndjson; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    return failure(error instanceof Error ? errorCodeFor(error) : "unavailable");
  }
}
