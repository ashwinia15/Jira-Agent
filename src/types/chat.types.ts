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
  ticketId?: string;
  action?: 'create' | 'update' | 'search';
  ticket?: JiraTicket;
  error?: boolean;
  errorMessage?: string;
}

export interface JiraTicket {
  id: string;
  title: string;
  status: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  assignee?: string;
  url: string;
}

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
  };
  settings: {
    theme: 'light' | 'dark';
  };
}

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
