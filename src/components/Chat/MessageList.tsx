import { useEffect, useRef } from 'react';
import { Message } from './Message';
import { TypingIndicator } from './TypingIndicator';
import { Message as MessageType } from '@/types/chat.types';

interface MessageListProps {
  messages: MessageType[];
  isTyping: boolean;
  streamingStatus?: string | null;
  onEditMessage?: (messageId: string, newContent: string) => void;
  onDeleteMessage?: (messageId: string) => void;
  onRegenerateResponse?: (userMessageContent: string) => void;
  onRetryMessage?: (content: string) => void;
  editingMessageId?: string | null;
  onStartEdit?: (messageId: string) => void;
  onCancelEdit?: () => void;
}

export const MessageList = ({
  messages,
  isTyping,
  streamingStatus,
  onEditMessage,
  onDeleteMessage,
  onRegenerateResponse,
  onRetryMessage,
  editingMessageId,
  onStartEdit,
  onCancelEdit,
}: MessageListProps) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldAutoScrollRef = useRef(true);

  const scrollToBottom = (behavior: ScrollBehavior = 'smooth') => {
    if (shouldAutoScrollRef.current) {
      messagesEndRef.current?.scrollIntoView({ behavior });
    }
  };

  // Check if user is near bottom of scroll
  const handleScroll = () => {
    if (!containerRef.current) return;
    
    const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
    const isNearBottom = scrollHeight - scrollTop - clientHeight < 100;
    
    shouldAutoScrollRef.current = isNearBottom;
  };

  // Always scroll to bottom when new messages arrive or typing starts
  useEffect(() => {
    scrollToBottom('smooth');
  }, [messages.length, isTyping]);

  // Instant scroll on mount
  useEffect(() => {
    scrollToBottom('auto');
  }, []);

  const getPreviousUserMessage = (index: number): string | undefined => {
    for (let i = index - 1; i >= 0; i--) {
      if (messages[i].role === 'user') {
        return messages[i].content;
      }
    }
    return undefined;
  };

  if (messages.length === 0 && !isTyping) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-primary-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Welcome to Jira Chat Assistant
          </h2>
          <p className="text-gray-600">
            Ask me to create tickets, search for issues, or update existing work items using natural language.
          </p>
          <div className="mt-6 grid gap-2">
            <div className="text-sm text-gray-500 text-left">
              <p className="font-medium mb-1">Try asking:</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>"Create a ticket for login page bug"</li>
                <li>"Show me all high priority tickets"</li>
                <li>"Update ticket JIRA-123 status to In Progress"</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="flex-1 overflow-y-auto p-4"
      role="log"
      aria-live="polite"
      aria-label="Chat messages"
      onScroll={handleScroll}
    >
      <div className="max-w-4xl mx-auto space-y-6">
        {messages.map((message, index) => (
          <Message
            key={message.id}
            message={message}
            onEdit={onEditMessage}
            onDelete={onDeleteMessage}
            onRegenerate={onRegenerateResponse}
            onRetry={onRetryMessage}
            isEditing={editingMessageId === message.id}
            onStartEdit={onStartEdit}
            onCancelEdit={onCancelEdit}
            previousUserMessage={
              message.role === 'assistant' ? getPreviousUserMessage(index) : undefined
            }
          />
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <TypingIndicator status={streamingStatus} />
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};
