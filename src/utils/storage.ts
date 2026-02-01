import { Conversation } from '@/types/chat.types';

const STORAGE_KEY = 'jira_chat_conversations';

export const saveConversations = (conversations: Record<string, Conversation>): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
  } catch (error) {
    console.error('Failed to save conversations:', error);
  }
};

export const loadConversations = (): Record<string, Conversation> => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch (error) {
    console.error('Failed to load conversations:', error);
    return {};
  }
};

export const clearConversations = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear conversations:', error);
  }
};
