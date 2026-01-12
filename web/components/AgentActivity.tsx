"use client"

import React from "react"
import { cn } from "@/lib/utils"
import {
  Brain,
  Search,
  Code,
  Globe,
  FileText,
  Zap,
  CheckCircle,
  Loader2,
} from "lucide-react"

interface AgentActivityProps {
  agentName: string
  status: "active" | "completed"
  tools?: Array<{
    name: string
    status: "calling" | "completed"
  }>
}

const agentConfig: Record<
  string,
  {
    icon: React.ComponentType<{ className?: string }>
    color: string
    bgColor: string
    label: string
  }
> = {
  coordinator: {
    icon: Zap,
    color: "text-yellow-600 dark:text-yellow-400",
    bgColor: "bg-yellow-100 dark:bg-yellow-950",
    label: "Coordinator",
  },
  planner: {
    icon: Brain,
    color: "text-purple-600 dark:text-purple-400",
    bgColor: "bg-purple-100 dark:bg-purple-950",
    label: "Planner",
  },
  supervisor: {
    icon: Zap,
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-100 dark:bg-blue-950",
    label: "Supervisor",
  },
  researcher: {
    icon: Search,
    color: "text-green-600 dark:text-green-400",
    bgColor: "bg-green-100 dark:bg-green-950",
    label: "Researcher",
  },
  coder: {
    icon: Code,
    color: "text-orange-600 dark:text-orange-400",
    bgColor: "bg-orange-100 dark:bg-orange-950",
    label: "Coder",
  },
  browser: {
    icon: Globe,
    color: "text-cyan-600 dark:text-cyan-400",
    bgColor: "bg-cyan-100 dark:bg-cyan-950",
    label: "Browser",
  },
  reporter: {
    icon: FileText,
    color: "text-pink-600 dark:text-pink-400",
    bgColor: "bg-pink-100 dark:bg-pink-950",
    label: "Reporter",
  },
}

export function AgentActivity({ agentName, status, tools }: AgentActivityProps) {
  const config = agentConfig[agentName.toLowerCase()] || agentConfig.supervisor
  const Icon = config.icon

  return (
    <div
      className={cn(
        "rounded-lg border p-3 transition-all duration-300",
        status === "active"
          ? "border-primary/50 bg-primary/5 shadow-sm"
          : "border-border bg-muted/30"
      )}
    >
      <div className="flex items-center gap-3">
        <div className={cn("rounded-md p-2", config.bgColor)}>
          <Icon className={cn("h-4 w-4", config.color)} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-semibold truncate">{config.label}</h4>
            {status === "active" && (
              <Loader2 className="h-3 w-3 animate-spin text-primary" />
            )}
            {status === "completed" && (
              <CheckCircle className="h-3 w-3 text-green-600 dark:text-green-400" />
            )}
          </div>

          {tools && tools.length > 0 && (
            <div className="mt-2 space-y-1">
              {tools.map((tool, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 text-xs text-muted-foreground"
                >
                  <div
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      tool.status === "calling"
                        ? "bg-blue-500 animate-pulse"
                        : "bg-green-500"
                    )}
                  />
                  <span className="truncate">{tool.name}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
