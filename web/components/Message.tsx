"use client"

import React from "react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { cn } from "@/lib/utils"
import { User, Bot } from "lucide-react"

interface MessageProps {
  role: "user" | "assistant"
  content: string
  reasoning?: string
}

export function Message({ role, content, reasoning }: MessageProps) {
  const isUser = role === "user"

  return (
    <div
      className={cn(
        "flex gap-4 px-4 py-6",
        isUser ? "bg-background" : "bg-muted/30"
      )}
    >
      <div
        className={cn(
          "flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-full border shadow-sm",
          isUser
            ? "bg-gradient-to-br from-blue-500 to-blue-600 text-white"
            : "bg-gradient-to-br from-purple-500 to-purple-600 text-white"
        )}
      >
        {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>

      <div className="flex-1 space-y-3">
        <div className="prose prose-sm max-w-none dark:prose-invert">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              // Custom styling for markdown elements
              p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
              ul: ({ children }) => <ul className="my-2 ml-4 list-disc">{children}</ul>,
              ol: ({ children }) => <ol className="my-2 ml-4 list-decimal">{children}</ol>,
              li: ({ children }) => <li className="my-1">{children}</li>,
              code: ({ inline, children, ...props }: any) => {
                return inline ? (
                  <code
                    className="rounded bg-muted px-1.5 py-0.5 text-sm font-mono text-foreground"
                    {...props}
                  >
                    {children}
                  </code>
                ) : (
                  <code
                    className="block rounded-md bg-muted p-4 text-sm font-mono overflow-x-auto"
                    {...props}
                  >
                    {children}
                  </code>
                )
              },
              pre: ({ children }) => <pre className="my-2 overflow-x-auto">{children}</pre>,
            }}
          >
            {content}
          </ReactMarkdown>
        </div>

        {reasoning && (
          <details className="group rounded-lg border border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-purple-950/30 p-3">
            <summary className="cursor-pointer text-sm font-medium text-purple-900 dark:text-purple-100 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
              💭 Reasoning Process
            </summary>
            <div className="mt-2 text-sm text-purple-800 dark:text-purple-200 whitespace-pre-wrap font-mono">
              {reasoning}
            </div>
          </details>
        )}
      </div>
    </div>
  )
}
