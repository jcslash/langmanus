// API Message Types
export interface Message {
  role: "user" | "assistant"
  content: string | ContentItem[]
}

export interface ContentItem {
  type: string
  text?: string
  image_url?: { url: string }
}

// API Request
export interface ChatRequest {
  messages: Message[]
  debug?: boolean
  deep_thinking_mode?: boolean
  search_before_planning?: boolean
}

// SSE Event Types
export type EventType =
  | "start_of_workflow"
  | "start_of_agent"
  | "start_of_llm"
  | "message"
  | "end_of_llm"
  | "end_of_agent"
  | "tool_call"
  | "tool_call_result"
  | "end_of_workflow"
  | "error"

export interface BaseEvent {
  event: EventType
  data: any
}

export interface StartOfWorkflowEvent extends BaseEvent {
  event: "start_of_workflow"
  data: {
    timestamp: string
  }
}

export interface StartOfAgentEvent extends BaseEvent {
  event: "start_of_agent"
  data: {
    agent_name: string
    timestamp: string
  }
}

export interface StartOfLLMEvent extends BaseEvent {
  event: "start_of_llm"
  data: {
    model: string
    timestamp: string
  }
}

export interface MessageEvent extends BaseEvent {
  event: "message"
  data: {
    content: string
    type?: "text" | "reasoning"
    timestamp: string
  }
}

export interface EndOfLLMEvent extends BaseEvent {
  event: "end_of_llm"
  data: {
    timestamp: string
  }
}

export interface EndOfAgentEvent extends BaseEvent {
  event: "end_of_agent"
  data: {
    agent_name: string
    timestamp: string
  }
}

export interface ToolCallEvent extends BaseEvent {
  event: "tool_call"
  data: {
    tool_name: string
    tool_input: any
    timestamp: string
  }
}

export interface ToolCallResultEvent extends BaseEvent {
  event: "tool_call_result"
  data: {
    tool_name: string
    result: any
    timestamp: string
  }
}

export interface EndOfWorkflowEvent extends BaseEvent {
  event: "end_of_workflow"
  data: {
    messages: Message[]
    timestamp: string
  }
}

export interface ErrorEvent extends BaseEvent {
  event: "error"
  data: {
    error: string
    timestamp: string
  }
}

export type SSEEvent =
  | StartOfWorkflowEvent
  | StartOfAgentEvent
  | StartOfLLMEvent
  | MessageEvent
  | EndOfLLMEvent
  | EndOfAgentEvent
  | ToolCallEvent
  | ToolCallResultEvent
  | EndOfWorkflowEvent
  | ErrorEvent

// UI State Types
export interface AgentActivity {
  agent_name: string
  status: "active" | "completed"
  startTime: string
  endTime?: string
  tools?: ToolActivity[]
}

export interface ToolActivity {
  tool_name: string
  status: "calling" | "completed"
  input: any
  result?: any
  timestamp: string
}
