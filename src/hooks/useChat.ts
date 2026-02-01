import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from '@/store/store';
import {
  createConversation,
  setActiveConversation,
  deleteConversation,
  addMessage,
  updateMessage,
  deleteMessage,
  setTyping,
  setError,
  setEditingMessageId,
} from '@/store/chatSlice';
import {
  selectActiveConversation,
  selectActiveConversationId,
  selectAllConversations,
  selectRecentMessages,
  selectIsTyping,
  selectError,
  selectEditingMessageId,
} from '@/store/selectors';
import { chatApi } from '@/services/api';
import { Message } from '@/types/chat.types';
import { generateId } from '@/utils/formatters';

export const useChat = () => {
  const dispatch = useDispatch<AppDispatch>();
  
  const activeConversation = useSelector(selectActiveConversation);
  const activeConversationId = useSelector(selectActiveConversationId);
  const allConversations = useSelector(selectAllConversations);
  const recentMessages = useSelector(selectRecentMessages);
  const isTyping = useSelector(selectIsTyping);
  const error = useSelector(selectError);
  const editingMessageId = useSelector(selectEditingMessageId);

  const handleCreateConversation = useCallback(() => {
    dispatch(createConversation({}));
  }, [dispatch]);

  const handleSelectConversation = useCallback(
    (id: string) => {
      dispatch(setActiveConversation(id));
    },
    [dispatch]
  );

  const handleDeleteConversation = useCallback(
    (id: string) => {
      dispatch(deleteConversation(id));
    },
    [dispatch]
  );

  const handleSendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || !activeConversationId) return;

      const userMessage: Message = {
        id: generateId(),
        role: 'user',
        content: content.trim(),
        timestamp: new Date().toISOString(),
      };

      // Add user message to conversation
      dispatch(addMessage({ conversationId: activeConversationId, message: userMessage }));
      dispatch(setTyping(true));
      dispatch(setError(null));

      try {
        // Call API
        const response = await chatApi.sendMessage({
          conversationId: activeConversationId,
          message: content.trim(),
        });

        // Add AI response
        const aiMessage: Message = {
          id: response.messageId,
          role: 'assistant',
          content: response.response,
          timestamp: response.timestamp,
          metadata: response.metadata,
        };

        dispatch(addMessage({ conversationId: activeConversationId, message: aiMessage }));
      } catch (err: any) {
        const errorMessage = err.message || 'Failed to send message. Please try again.';
        dispatch(setError(errorMessage));

        // Add error message to chat
        const errorMsg: Message = {
          id: generateId(),
          role: 'assistant',
          content: errorMessage,
          timestamp: new Date().toISOString(),
          error: true,
          metadata: {
            error: true,
            errorMessage,
          },
        };

        dispatch(addMessage({ conversationId: activeConversationId, message: errorMsg }));
      } finally {
        dispatch(setTyping(false));
      }
    },
    [activeConversationId, dispatch]
  );

  const handleEditMessage = useCallback(
    async (messageId: string, newContent: string) => {
      if (!activeConversationId) return;

      dispatch(updateMessage({
        conversationId: activeConversationId,
        messageId,
        content: newContent,
      }));
      dispatch(setEditingMessageId(null));

      // Regenerate AI response
      dispatch(setTyping(true));

      try {
        const response = await chatApi.sendMessage({
          conversationId: activeConversationId,
          message: newContent,
        });

        const aiMessage: Message = {
          id: response.messageId,
          role: 'assistant',
          content: response.response,
          timestamp: response.timestamp,
          metadata: response.metadata,
        };

        dispatch(addMessage({ conversationId: activeConversationId, message: aiMessage }));
      } catch (err: any) {
        dispatch(setError(err.message || 'Failed to regenerate response'));
      } finally {
        dispatch(setTyping(false));
      }
    },
    [activeConversationId, dispatch]
  );

  const handleDeleteMessage = useCallback(
    (messageId: string) => {
      if (!activeConversationId) return;
      dispatch(deleteMessage({ conversationId: activeConversationId, messageId }));
    },
    [activeConversationId, dispatch]
  );

  const handleRegenerateResponse = useCallback(
    async (userMessageContent: string) => {
      if (!activeConversationId) return;

      dispatch(setTyping(true));
      dispatch(setError(null));

      try {
        const response = await chatApi.sendMessage({
          conversationId: activeConversationId,
          message: userMessageContent,
        });

        const aiMessage: Message = {
          id: response.messageId,
          role: 'assistant',
          content: response.response,
          timestamp: response.timestamp,
          metadata: response.metadata,
        };

        dispatch(addMessage({ conversationId: activeConversationId, message: aiMessage }));
      } catch (err: any) {
        dispatch(setError(err.message || 'Failed to regenerate response'));
      } finally {
        dispatch(setTyping(false));
      }
    },
    [activeConversationId, dispatch]
  );

  const handleRetryMessage = useCallback(
    async (messageContent: string) => {
      await handleSendMessage(messageContent);
    },
    [handleSendMessage]
  );

  const startEditing = useCallback(
    (messageId: string) => {
      dispatch(setEditingMessageId(messageId));
    },
    [dispatch]
  );

  const cancelEditing = useCallback(() => {
    dispatch(setEditingMessageId(null));
  }, [dispatch]);

  return {
    // State
    activeConversation,
    activeConversationId,
    allConversations,
    recentMessages,
    isTyping,
    error,
    editingMessageId,

    // Actions
    createConversation: handleCreateConversation,
    selectConversation: handleSelectConversation,
    deleteConversation: handleDeleteConversation,
    sendMessage: handleSendMessage,
    editMessage: handleEditMessage,
    deleteMessage: handleDeleteMessage,
    regenerateResponse: handleRegenerateResponse,
    retryMessage: handleRetryMessage,
    startEditing,
    cancelEditing,
  };
};
