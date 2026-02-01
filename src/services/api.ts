import axios, { AxiosError } from 'axios';
import {
  ChatRequest,
  ChatResponse,
  StreamEvent,
  ErrorResponse,
  Conversation,
} from '@/types/chat.types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://43.205.90.235:8000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000, // 60 seconds for long operations
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token here if needed
    // const token = localStorage.getItem('auth_token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ErrorResponse>) => {
    const errorMessage = error.response?.data?.message || error.message || 'An error occurred';
    return Promise.reject({
      message: errorMessage,
      retryable: error.response?.data?.retryable ?? true,
      status: error.response?.status,
    });
  }
);

export const chatApi = {
  /**
   * Send a message to the chat API (synchronous)
   * Uses /chat endpoint
   */
  sendMessage: async (request: ChatRequest): Promise<ChatResponse> => {
    const response = await apiClient.post<ChatResponse>('/chat', request);
    return response.data;
  },

  /**
   * Send a message to the chat API with streaming (SSE)
   * Uses /chat/stream endpoint
   * @param request Chat request with session_id and question
   * @param onEvent Callback for each streaming event
   * @returns Promise that resolves with the final ChatResponse
   */
  sendMessageStream: async (
    request: ChatRequest,
    onEvent: (event: StreamEvent) => void
  ): Promise<ChatResponse> => {
    return new Promise<ChatResponse>((resolve, reject) => {
      const url = `${API_BASE_URL}/chat/stream`;

      fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      })
        .then(async (response) => {
          if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.detail || `HTTP ${response.status}: ${response.statusText}`);
          }

          if (!response.body) {
            throw new Error('Response body is not readable');
          }

          const reader = response.body.getReader();
          const decoder = new TextDecoder();
          let buffer = '';

          while (true) {
            const { done, value } = await reader.read();

            if (done) {
              break;
            }

            // Decode chunk and add to buffer
            buffer += decoder.decode(value, { stream: true });

            // Process complete lines
            const lines = buffer.split('\n');
            buffer = lines.pop() || ''; // Keep incomplete line in buffer

            for (const line of lines) {
              if (line.startsWith('data: ')) {
                try {
                  const eventData: StreamEvent = JSON.parse(line.slice(6));

                  // Call event callback
                  onEvent(eventData);

                  // If complete event, resolve with result
                  if (eventData.event === 'complete' && eventData.result) {
                    resolve(eventData.result);
                    return;
                  }

                  // If error event, reject
                  if (eventData.event === 'error') {
                    reject(new Error(eventData.message || 'Stream error'));
                    return;
                  }
                } catch (parseError) {
                  console.error('Failed to parse SSE event:', line, parseError);
                }
              }
            }
          }

          // If we reach here without a complete event, it's an error
          reject(new Error('Stream ended without complete event'));
        })
        .catch((error) => {
          reject(error);
        });
    });
  },

  /**
   * Check API health status
   */
  checkHealth: async (): Promise<{ status: string; service: string }> => {
    const response = await apiClient.get('/health');
    return response.data;
  },

  /**
   * Get vector store statistics
   */
  getStats: async (): Promise<{
    total_tickets: number;
    dimension: number;
    index_path: string;
  }> => {
    const response = await apiClient.get('/stats');
    return response.data;
  },

  /**
   * Trigger manual sync
   */
  triggerSync: async (): Promise<{ message: string; status: string }> => {
    const response = await apiClient.post('/sync');
    return response.data;
  },

  /**
   * Get conversation history (local only - not from backend)
   */
  getConversation: async (conversationId: string): Promise<Conversation> => {
    // This is a placeholder for future backend integration
    throw new Error('getConversation not implemented - using local storage');
  },

  /**
   * Create a new conversation (local only - not from backend)
   */
  createConversation: async (): Promise<{ id: string; createdAt: string }> => {
    // This is a placeholder for future backend integration
    throw new Error('createConversation not implemented - using local storage');
  },

  /**
   * Delete a conversation (local only - not from backend)
   */
  deleteConversation: async (conversationId: string): Promise<void> => {
    // This is a placeholder for future backend integration
    throw new Error('deleteConversation not implemented - using local storage');
  },

  /**
   * Update message (local only - not from backend)
   */
  updateMessage: async (
    conversationId: string,
    messageId: string,
    content: string
  ): Promise<void> => {
    // This is a placeholder for future backend integration
    throw new Error('updateMessage not implemented - using local storage');
  },
};

export default apiClient;
