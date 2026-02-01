import { RootState } from './store';
import { Conversation, Message } from '@/types/chat.types';

export const selectActiveConversation = (state: RootState): Conversation | null => {
  const activeId = state.chat.conversations.activeId;
  return activeId ? state.chat.conversations.byId[activeId] : null;
};

export const selectActiveConversationId = (state: RootState): string | null => {
  return state.chat.conversations.activeId;
};

export const selectAllConversations = (state: RootState): Conversation[] => {
  return state.chat.conversations.allIds.map((id) => state.chat.conversations.byId[id]);
};

export const selectRecentMessages = (state: RootState): Message[] => {
  const activeConversation = selectActiveConversation(state);
  if (!activeConversation) return [];
  
  // Return last 10 messages
  return activeConversation.messages.slice(-10);
};

export const selectIsTyping = (state: RootState): boolean => {
  return state.chat.ui.isTyping;
};

export const selectSidebarOpen = (state: RootState): boolean => {
  return state.chat.ui.sidebarOpen;
};

export const selectError = (state: RootState): string | null => {
  return state.chat.ui.error;
};

export const selectEditingMessageId = (state: RootState): string | null => {
  return state.chat.ui.editingMessageId;
};

export const selectTheme = (state: RootState): 'light' | 'dark' => {
  return state.chat.settings.theme;
};

export const selectStreamingStatus = (state: RootState): string | null => {
  return state.chat.ui.streamingStatus;
};

export const selectStreamingEvent = (state: RootState) => {
  return state.chat.ui.streamingEvent;
};