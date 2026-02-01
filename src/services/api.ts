import axios, { AxiosError } from 'axios';
import {
  SendMessageRequest,
  SendMessageResponse,
  ErrorResponse,
  Conversation,
} from '@/types/chat.types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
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
   * Send a message to the chat API
   */
  sendMessage: async (data: SendMessageRequest): Promise<SendMessageResponse> => {
    const response = await apiClient.post<SendMessageResponse>('/chat/message', data);
    return response.data;
  },

  /**
   * Get conversation history
   */
  getConversation: async (conversationId: string): Promise<Conversation> => {
    const response = await apiClient.get<Conversation>(`/chat/conversations/${conversationId}`);
    return response.data;
  },

  /**
   * Create a new conversation
   */
  createConversation: async (): Promise<{ id: string; createdAt: string }> => {
    const response = await apiClient.post<{ id: string; createdAt: string }>(
      '/chat/conversations'
    );
    return response.data;
  },

  /**
   * Delete a conversation
   */
  deleteConversation: async (conversationId: string): Promise<void> => {
    await apiClient.delete(`/chat/conversations/${conversationId}`);
  },

  /**
   * Update message
   */
  updateMessage: async (
    conversationId: string,
    messageId: string,
    content: string
  ): Promise<SendMessageResponse> => {
    const response = await apiClient.put<SendMessageResponse>(
      `/chat/conversations/${conversationId}/messages/${messageId}`,
      { content }
    );
    return response.data;
  },
};

export default apiClient;
