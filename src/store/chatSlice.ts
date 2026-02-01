import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ChatState, Conversation, Message, StreamEventType } from '@/types/chat.types';
import { loadConversations, saveConversations } from '@/utils/storage';
import { generateId, truncateText } from '@/utils/formatters';

const initialState: ChatState = {
  conversations: {
    byId: loadConversations(),
    allIds: Object.keys(loadConversations()),
    activeId: null,
  },
  ui: {
    isTyping: false,
    sidebarOpen: false,
    error: null,
    editingMessageId: null,
    streamingStatus: null,
    streamingEvent: null,
  },
  settings: {
    theme: 'light',
  },
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    // Conversation management
    createConversation: (state, action: PayloadAction<{ id?: string }>) => {
      const id = action.payload.id || generateId();
      const now = new Date().toISOString();
      const newConversation: Conversation = {
        id,
        title: 'New Chat',
        createdAt: now,
        updatedAt: now,
        messages: [],
      };
      state.conversations.byId[id] = newConversation;
      state.conversations.allIds.unshift(id);
      state.conversations.activeId = id;
      saveConversations(state.conversations.byId);
    },

    setActiveConversation: (state, action: PayloadAction<string>) => {
      state.conversations.activeId = action.payload;
    },

    deleteConversation: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      delete state.conversations.byId[id];
      state.conversations.allIds = state.conversations.allIds.filter((cid) => cid !== id);
      if (state.conversations.activeId === id) {
        state.conversations.activeId = state.conversations.allIds[0] || null;
      }
      saveConversations(state.conversations.byId);
    },

    updateConversationTitle: (
      state,
      action: PayloadAction<{ id: string; title: string }>
    ) => {
      const { id, title } = action.payload;
      if (state.conversations.byId[id]) {
        state.conversations.byId[id].title = truncateText(title, 50);
        state.conversations.byId[id].updatedAt = new Date().toISOString();
        saveConversations(state.conversations.byId);
      }
    },

    // Message management
    addMessage: (
      state,
      action: PayloadAction<{ conversationId: string; message: Message }>
    ) => {
      const { conversationId, message } = action.payload;
      const conversation = state.conversations.byId[conversationId];
      if (conversation) {
        conversation.messages.push(message);
        conversation.updatedAt = new Date().toISOString();
        
        // Auto-generate title from first user message
        if (
          conversation.messages.length === 1 &&
          message.role === 'user' &&
          conversation.title === 'New Chat'
        ) {
          conversation.title = truncateText(message.content, 50);
        }
        
        saveConversations(state.conversations.byId);
      }
    },

    updateMessage: (
      state,
      action: PayloadAction<{
        conversationId: string;
        messageId: string;
        content: string;
      }>
    ) => {
      const { conversationId, messageId, content } = action.payload;
      const conversation = state.conversations.byId[conversationId];
      if (conversation) {
        const message = conversation.messages.find((m) => m.id === messageId);
        if (message) {
          message.content = content;
          message.isEdited = true;
          conversation.updatedAt = new Date().toISOString();
          saveConversations(state.conversations.byId);
        }
      }
    },

    deleteMessage: (
      state,
      action: PayloadAction<{ conversationId: string; messageId: string }>
    ) => {
      const { conversationId, messageId } = action.payload;
      const conversation = state.conversations.byId[conversationId];
      if (conversation) {
        conversation.messages = conversation.messages.filter((m) => m.id !== messageId);
        conversation.updatedAt = new Date().toISOString();
        saveConversations(state.conversations.byId);
      }
    },

    // Get last 10 messages
    getRecentMessages: (state, action: PayloadAction<string>) => {
      const conversationId = action.payload;
      const conversation = state.conversations.byId[conversationId];
      if (conversation && conversation.messages.length > 10) {
        // This is handled in the selector, not mutation
        // Just mark that we need to slice
      }
    },

    // UI state
    setTyping: (state, action: PayloadAction<boolean>) => {
      state.ui.isTyping = action.payload;
    },

    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.ui.sidebarOpen = action.payload;
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.ui.error = action.payload;
    },

    setEditingMessageId: (state, action: PayloadAction<string | null>) => {
      state.ui.editingMessageId = action.payload;
    },

    setStreamingStatus: (state, action: PayloadAction<string | null>) => {
      state.ui.streamingStatus = action.payload;
    },

    setStreamingEvent: (state, action: PayloadAction<StreamEventType | null>) => {
      state.ui.streamingEvent = action.payload;
    },

    // Settings
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.settings.theme = action.payload;
    },

    // Clear all data
    clearAllConversations: (state) => {
      state.conversations.byId = {};
      state.conversations.allIds = [];
      state.conversations.activeId = null;
      saveConversations({});
    },
  },
});

export const {
  createConversation,
  setActiveConversation,
  deleteConversation,
  updateConversationTitle,
  addMessage,
  updateMessage,
  deleteMessage,
  setTyping,
  setSidebarOpen,
  setError,
  setEditingMessageId,
  setStreamingStatus,
  setStreamingEvent,
  setTheme,
  clearAllConversations,
} = chatSlice.actions;

export default chatSlice.reducer;
