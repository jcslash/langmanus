"use client"

import React, { useState, useRef, useEffect } from "react"
import { Message } from "./Message"
import { AgentActivity } from "./AgentActivity"
import { ChatInput, ChatOptions } from "./ChatInput"
import { api } from "@/services/api"
import { Message as MessageType, SSEEvent, AgentActivity as AgentActivityType } from "@/types"
import { AlertCircle } from "lucide-react"

export function ChatContainer() {
  const [messages, setMessages] = useState<MessageType[]>([])
  const [currentResponse, setCurrentResponse] = useState("")
  const [currentReasoning, setCurrentReasoning] = useState("")
  const [agents, setAgents] = useState<Map<string, AgentActivityType>>(new Map())
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const chatContainerRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, currentResponse, agents])

  const handleSend = async (content: string, options: ChatOptions) => {
    const userMessage: MessageType = { role: "user", content }
    setMessages((prev) => [...prev, userMessage])
    setCurrentResponse("")
    setCurrentReasoning("")
    setAgents(new Map())
    setLoading(true)
    setError(null)

    try {
      await api.chat(
        {
          messages: [...messages, userMessage],
          debug: options.debug,
          deep_thinking_mode: options.deepThinkingMode,
          search_before_planning: options.searchBeforePlanning,
        },
        (event: SSEEvent) => {
          handleEvent(event)
        }
      )
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
      console.error("Chat error:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleEvent = (event: SSEEvent) => {
    switch (event.event) {
      case "start_of_agent":
        setAgents((prev) => {
          const newAgents = new Map(prev)
          newAgents.set(event.data.agent_name, {
            agent_name: event.data.agent_name,
            status: "active",
            startTime: event.data.timestamp,
            tools: [],
          })
          return newAgents
        })
        break

      case "end_of_agent":
        setAgents((prev) => {
          const newAgents = new Map(prev)
          const agent = newAgents.get(event.data.agent_name)
          if (agent) {
            agent.status = "completed"
            agent.endTime = event.data.timestamp
          }
          return newAgents
        })
        break

      case "tool_call":
        setAgents((prev) => {
          const newAgents = new Map(prev)
          // Find the active agent
          for (const [name, agent] of newAgents.entries()) {
            if (agent.status === "active") {
              agent.tools = agent.tools || []
              agent.tools.push({
                tool_name: event.data.tool_name,
                status: "calling",
                input: event.data.tool_input,
                timestamp: event.data.timestamp,
              })
              break
            }
          }
          return newAgents
        })
        break

      case "tool_call_result":
        setAgents((prev) => {
          const newAgents = new Map(prev)
          // Find the active agent and update the last tool
          for (const [name, agent] of newAgents.entries()) {
            if (agent.status === "active" && agent.tools && agent.tools.length > 0) {
              const lastTool = agent.tools[agent.tools.length - 1]
              if (lastTool.tool_name === event.data.tool_name) {
                lastTool.status = "completed"
                lastTool.result = event.data.result
              }
              break
            }
          }
          return newAgents
        })
        break

      case "message":
        if (event.data.type === "reasoning") {
          setCurrentReasoning((prev) => prev + event.data.content)
        } else {
          setCurrentResponse((prev) => prev + event.data.content)
        }
        break

      case "end_of_workflow":
        if (event.data.messages && event.data.messages.length > 0) {
          const assistantMessages = event.data.messages.filter(
            (m: MessageType) => m.role === "assistant"
          )
          if (assistantMessages.length > 0) {
            const lastMessage = assistantMessages[assistantMessages.length - 1]
            setMessages((prev) => [...prev, lastMessage])
          }
        } else if (currentResponse) {
          // Fallback: use accumulated response
          setMessages((prev) => [
            ...prev,
            { role: "assistant", content: currentResponse },
          ])
        }
        setCurrentResponse("")
        setCurrentReasoning("")
        break

      case "error":
        setError(event.data.error)
        break
    }
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="container flex h-16 items-center px-4">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
              LM
            </div>
            <div>
              <h1 className="text-lg font-semibold">LangManus</h1>
              <p className="text-xs text-muted-foreground">
                AI Automation Framework
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <div
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto"
      >
        <div className="container max-w-4xl mx-auto">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full py-12 px-4">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-white font-bold text-2xl mb-6">
                LM
              </div>
              <h2 className="text-2xl font-bold mb-2">Welcome to LangManus</h2>
              <p className="text-muted-foreground text-center max-w-md mb-8">
                A community-driven AI automation framework with multi-agent orchestration.
                Ask me anything!
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl">
                {[
                  "Calculate the influence of a GitHub repository",
                  "Research and summarize a topic",
                  "Execute Python code to analyze data",
                  "Browse a website and extract information",
                ].map((example, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(example, { debug: false, deepThinkingMode: false, searchBeforePlanning: false })}
                    disabled={loading}
                    className="text-left p-4 rounded-lg border bg-muted/50 hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <p className="text-sm">{example}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((message, idx) => (
            <Message key={idx} role={message.role} content={message.content as string} />
          ))}

          {currentResponse && (
            <Message
              role="assistant"
              content={currentResponse}
              reasoning={currentReasoning || undefined}
            />
          )}

          {agents.size > 0 && (
            <div className="px-4 py-6 bg-muted/30">
              <h3 className="text-sm font-semibold mb-3 text-muted-foreground">
                Agent Activity
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {Array.from(agents.values()).map((agent, idx) => (
                  <AgentActivity
                    key={idx}
                    agentName={agent.agent_name}
                    status={agent.status}
                    tools={agent.tools?.map(t => ({ name: t.tool_name, status: t.status }))}
                  />
                ))}
              </div>
            </div>
          )}

          {error && (
            <div className="px-4 py-6">
              <div className="rounded-lg border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/30 p-4 flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-semibold text-red-900 dark:text-red-100 mb-1">
                    Error
                  </h4>
                  <p className="text-sm text-red-800 dark:text-red-200">
                    {error}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <ChatInput onSend={handleSend} disabled={loading} loading={loading} />
    </div>
  )
}
