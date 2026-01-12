"use client"

import React, { useState, useRef, useEffect } from "react"
import { Send, Loader2, Settings2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface ChatInputProps {
  onSend: (message: string, options: ChatOptions) => void
  disabled?: boolean
  loading?: boolean
}

export interface ChatOptions {
  debug: boolean
  deepThinkingMode: boolean
  searchBeforePlanning: boolean
}

export function ChatInput({ onSend, disabled, loading }: ChatInputProps) {
  const [message, setMessage] = useState("")
  const [showOptions, setShowOptions] = useState(false)
  const [options, setOptions] = useState<ChatOptions>({
    debug: false,
    deepThinkingMode: false,
    searchBeforePlanning: false,
  })
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`
    }
  }, [message])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (message.trim() && !disabled && !loading) {
      onSend(message.trim(), options)
      setMessage("")
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <div className="border-t bg-background p-4">
      {showOptions && (
        <div className="mb-3 rounded-lg border bg-muted/50 p-3 space-y-2">
          <label className="flex items-center gap-2 text-sm cursor-pointer hover:text-foreground transition-colors">
            <input
              type="checkbox"
              checked={options.debug}
              onChange={(e) =>
                setOptions({ ...options, debug: e.target.checked })
              }
              className="rounded border-gray-300"
            />
            <span>Debug Mode</span>
          </label>
          <label className="flex items-center gap-2 text-sm cursor-pointer hover:text-foreground transition-colors">
            <input
              type="checkbox"
              checked={options.deepThinkingMode}
              onChange={(e) =>
                setOptions({ ...options, deepThinkingMode: e.target.checked })
              }
              className="rounded border-gray-300"
            />
            <span>Deep Thinking Mode</span>
          </label>
          <label className="flex items-center gap-2 text-sm cursor-pointer hover:text-foreground transition-colors">
            <input
              type="checkbox"
              checked={options.searchBeforePlanning}
              onChange={(e) =>
                setOptions({ ...options, searchBeforePlanning: e.target.checked })
              }
              className="rounded border-gray-300"
            />
            <span>Search Before Planning</span>
          </label>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex gap-2">
        <button
          type="button"
          onClick={() => setShowOptions(!showOptions)}
          className={cn(
            "flex items-center justify-center h-10 w-10 rounded-lg border transition-colors",
            showOptions
              ? "bg-primary text-primary-foreground"
              : "bg-background hover:bg-muted"
          )}
          disabled={disabled || loading}
        >
          <Settings2 className="h-4 w-4" />
        </button>

        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask me anything..."
            disabled={disabled || loading}
            rows={1}
            className="w-full resize-none rounded-lg border bg-background px-4 py-3 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed max-h-32 overflow-y-auto"
          />
          <button
            type="submit"
            disabled={!message.trim() || disabled || loading}
            className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center h-8 w-8 rounded-md bg-primary text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </button>
        </div>
      </form>

      <p className="mt-2 text-xs text-muted-foreground text-center">
        LangManus can make mistakes. Consider checking important information.
      </p>
    </div>
  )
}
