import { ChatRequest, SSEEvent } from "@/types"
import { createParser, ParsedEvent, ReconnectInterval } from "eventsource-parser"

export class LangManusAPI {
  private baseURL: string

  constructor(baseURL?: string) {
    this.baseURL = baseURL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
  }

  async *streamChat(
    request: ChatRequest,
    onEvent?: (event: SSEEvent) => void
  ): AsyncGenerator<SSEEvent, void, unknown> {
    const response = await fetch(`${this.baseURL}/api/chat/stream`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(request),
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const reader = response.body?.getReader()
    if (!reader) {
      throw new Error("No response body")
    }

    const decoder = new TextDecoder()
    let buffer = ""

    const parser = createParser((event: ParsedEvent | ReconnectInterval) => {
      if (event.type === "event") {
        const eventName = event.event || "message"
        const data = event.data

        if (data === "[DONE]") {
          return
        }

        try {
          const parsedData = JSON.parse(data)
          const sseEvent: SSEEvent = {
            event: eventName as any,
            data: parsedData,
          }

          if (onEvent) {
            onEvent(sseEvent)
          }
        } catch (e) {
          console.error("Failed to parse SSE data:", e)
        }
      }
    })

    try {
      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        parser.feed(buffer)
        buffer = ""
      }
    } finally {
      reader.releaseLock()
    }
  }

  // Helper method for simpler usage
  async chat(
    request: ChatRequest,
    onEvent: (event: SSEEvent) => void
  ): Promise<void> {
    for await (const event of this.streamChat(request, onEvent)) {
      // Events are handled by the callback
    }
  }
}

// Singleton instance
export const api = new LangManusAPI()
