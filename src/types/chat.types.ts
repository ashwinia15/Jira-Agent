export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  metadata?: MessageMetadata;
  isEdited?: boolean;
  error?: boolean;
}

export interface MessageMetadata {
  tickets?: TicketInfo[];
  type?: ResponseType;
  error?: boolean;
  errorMessage?: string;
}

export interface TicketInfo {
  key: string;                    // Jira ticket key (e.g., "SCRUM-123")
  summary: string;                // Ticket title/summary
  description: string;            // Full ticket description
  status: string;                 // Status (e.g., "To Do", "In Progress", "Done")
  priority: string;               // Priority (e.g., "High", "Medium", "Low", "None")
  similarity_score: number | null; // 0.0-1.0, present only for SIMILAR type
}

export type ResponseType = "SIMILAR" | "CREATED" | "UPDATED";

// Legacy type alias for backwards compatibility
export type JiraTicket = TicketInfo;

export interface Conversation {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: Message[];
}

export interface ChatState {
  conversations: {
    byId: Record<string, Conversation>;
    allIds: string[];
    activeId: string | null;
  };
  ui: {
    isTyping: boolean;
    sidebarOpen: boolean;
    error: string | null;
    editingMessageId: string | null;
    streamingStatus: string | null;
    streamingEvent: StreamEventType | null;
  };
  settings: {
    theme: 'light' | 'dark';
  };
}

// ============================================
// API REQUEST/RESPONSE MODELS
// ============================================

export interface ChatRequest {
  session_id: string;  // Unique session identifier
  question: string;    // Natural language query
}

export interface ChatResponse {
  session_id: string;             // Echo of request session_id
  message: string;                // AI-generated response message
  tickets: TicketInfo[];          // Array of tickets (can be empty)
  type: ResponseType;             // "SIMILAR" | "CREATED" | "UPDATED"
  error: string | null;           // Error message or null if successful
}

// ============================================
// STREAMING MODELS
// ============================================

export type StreamEventType = 
  | "start"
  | "guardrail"
  | "orchestrator"
  | "similarity"
  | "similarity_found"
  | "similarity_not_found"
  | "ticket_created"
  | "ticket_updated"
  | "complete"
  | "error"
  | "done";

export interface StreamEvent {
  event: StreamEventType;
  message?: string;
  timestamp: string;              // ISO 8601 format
  count?: number;                 // For similarity_found event
  ticket_key?: string;            // For ticket_created/updated events
  result?: ChatResponse;          // For complete event
}

// ============================================
// LEGACY TYPES (for backwards compatibility)
// ============================================

export interface SendMessageRequest {
  conversationId: string;
  message: string;
  userId?: string | null;
}

export interface SendMessageResponse {
  messageId: string;
  response: string;
  metadata?: MessageMetadata;
  timestamp: string;
}

export interface ErrorResponse {
  error: string;
  message: string;
  retryable?: boolean;
}
