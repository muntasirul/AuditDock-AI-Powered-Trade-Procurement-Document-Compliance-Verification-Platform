import { chatFailureSchema, chatStreamLineSchema } from "./protocol";
import type { ChatErrorCode, ChatRequest } from "./protocol";

export type ReplyOutcome =
  | { readonly kind: "done" }
  | { readonly kind: "stopped" }
  | { readonly kind: "error"; readonly code: ChatErrorCode };

type ByteReader = ReadableStreamDefaultReader<Uint8Array>;

async function readChunks(reader: ByteReader, onChunk: (chunk: Uint8Array) => void): Promise<void> {
  const result = await reader.read();
  if (result.done) {
    return;
  }
  onChunk(result.value);
  await readChunks(reader, onChunk);
}

function parseLine(line: string): ReturnType<typeof chatStreamLineSchema.safeParse> | undefined {
  if (line.trim() === "") {
    return undefined;
  }
  try {
    return chatStreamLineSchema.safeParse(JSON.parse(line));
  } catch {
    return undefined;
  }
}

async function failureCode(response: Response): Promise<ChatErrorCode> {
  try {
    const parsed = chatFailureSchema.safeParse(await response.json());
    return parsed.success ? parsed.data.code : "unavailable";
  } catch {
    return "unavailable";
  }
}

async function streamReply(
  body: ReadableStream<Uint8Array>,
  onDelta: (text: string) => void,
): Promise<ReplyOutcome> {
  const decoder = new TextDecoder();
  let pending = "";
  let failed: ChatErrorCode | undefined;

  await readChunks(body.getReader(), (chunk) => {
    const lines = (pending + decoder.decode(chunk, { stream: true })).split("\n");
    pending = lines.pop() ?? "";
    for (const line of lines) {
      const parsed = parseLine(line);
      if (parsed?.success === true && parsed.data.type === "delta") {
        onDelta(parsed.data.text);
      }
      if (parsed?.success === true && parsed.data.type === "error") {
        failed = parsed.data.code;
      }
    }
  });

  return failed === undefined ? { kind: "done" } : { kind: "error", code: failed };
}

// Posts the conversation to the assistant and feeds the reply to `onDelta` as it is written.
export async function requestReply(
  request: ChatRequest,
  signal: AbortSignal,
  onDelta: (text: string) => void,
): Promise<ReplyOutcome> {
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
      signal,
    });
    if (!response.ok || response.body === null) {
      return { kind: "error", code: await failureCode(response) };
    }
    return await streamReply(response.body, onDelta);
  } catch {
    return signal.aborted ? { kind: "stopped" } : { kind: "error", code: "unavailable" };
  }
}
