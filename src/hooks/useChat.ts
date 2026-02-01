import { useCallback, useMemo } from 'react';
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
  setStreamingStatus,
  setStreamingEvent,
} from '@/store/chatSlice';
import {
  selectActiveConversation,
  selectActiveConversationId,
  selectAllConversations,
  selectRecentMessages,
  selectIsTyping,
  selectError,
  selectEditingMessageId,
  selectStreamingStatus,
  selectStreamingEvent,
} from '@/store/selectors';
import { chatApi } from '@/services/api';
import { Message, StreamEvent } from '@/types/chat.types';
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
  const streamingStatus = useSelector(selectStreamingStatus);
  const streamingEvent = useSelector(selectStreamingEvent);

  // Generate session_id from conversation ID
  const sessionId = useMemo(() => {
    return activeConversationId || `session-${Date.now()}`;
  }, [activeConversationId]);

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

  /**
   * Handle streaming events
   */
  const handleStreamEvent = useCallback(
    (event: StreamEvent) => {
      dispatch(setStreamingEvent(event.event));

      // Map event types to user-friendly status messages
      const statusMessages: Record<string, string> = {
        start: '🚀 Processing your request...',
        guardrail: '🛡️ Validating request...',
        orchestrator: '🧠 Analyzing intent...',
        similarity: '🔍 Searching for similar tickets...',
        similarity_found: `✅ Found ${event.count || 0} similar ticket${event.count === 1 ? '' : 's'}`,
        similarity_not_found: '🔍 No similar tickets found',
        ticket_created: `🎉 Created ticket ${event.ticket_key}!`,
        ticket_updated: `✏️ Updated ticket ${event.ticket_key}!`,
      };

      const statusMessage = event.message || statusMessages[event.event] || '';
      if (statusMessage) {
        dispatch(setStreamingStatus(statusMessage));
      }
    },
    [dispatch]
  );

  /**
   * Send message using streaming API
   */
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
      dispatch(setStreamingStatus('🚀 Processing your request...'));

      try {
        // Call streaming API
        const response = await chatApi.sendMessageStream(
          {
            session_id: sessionId,
            question: content.trim(),
          },
          handleStreamEvent
        );

        // Clear streaming status
        dispatch(setStreamingStatus(null));
        dispatch(setStreamingEvent(null));

        // Handle response
        if (response.error) {
          const errorMsg: Message = {
            id: generateId(),
            role: 'assistant',
            content: `Error: ${response.error}`,
            timestamp: new Date().toISOString(),
            error: true,
            metadata: {
              error: true,
              errorMessage: response.error,
            },
          };
          dispatch(addMessage({ conversationId: activeConversationId, message: errorMsg }));
          dispatch(setError(response.error));
        } else {
          // Add AI response with tickets
          const aiMessage: Message = {
            id: generateId(),
            role: 'assistant',
            content: response.message,
            timestamp: new Date().toISOString(),
            metadata: {
              tickets: response.tickets,
              type: response.type,
            },
          };
          dispatch(addMessage({ conversationId: activeConversationId, message: aiMessage }));
        }
      } catch (err: any) {
        dispatch(setStreamingStatus(null));
        dispatch(setStreamingEvent(null));
        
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
    [activeConversationId, sessionId, dispatch, handleStreamEvent]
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

      // Regenerate AI response using streaming
      await handleSendMessage(newContent);
    },
    [activeConversationId, dispatch, handleSendMessage]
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
      dispatch(setStreamingStatus('🔄 Regenerating response...'));

      try {
        const response = await chatApi.sendMessageStream(
          {
            session_id: sessionId,
            question: userMessageContent,
          },
          handleStreamEvent
        );

        dispatch(setStreamingStatus(null));
        dispatch(setStreamingEvent(null));

        if (response.error) {
          dispatch(setError(response.error));
        } else {
          const aiMessage: Message = {
            id: generateId(),
            role: 'assistant',
            content: response.message,
            timestamp: new Date().toISOString(),
            metadata: {
              tickets: response.tickets,
              type: response.type,
            },
          };
          dispatch(addMessage({ conversationId: activeConversationId, message: aiMessage }));
        }
      } catch (err: any) {
        dispatch(setStreamingStatus(null));
        dispatch(setStreamingEvent(null));
        dispatch(setError(err.message || 'Failed to regenerate response'));
      } finally {
        dispatch(setTyping(false));
      }
    },
    [activeConversationId, sessionId, dispatch, handleStreamEvent]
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
    streamingStatus,
    streamingEvent,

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
