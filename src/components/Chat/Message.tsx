import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { User, Bot } from 'lucide-react';
import { Message as MessageType } from '@/types/chat.types';
import { MessageActions } from './MessageActions';
import { JiraTicketCard } from './JiraTicketCard';
import { ErrorMessage } from './ErrorMessage';
import { TextArea } from '@/components/ui/TextArea';
import { Button } from '@/components/ui/Button';
import { formatTimestamp } from '@/utils/formatters';
import { markdownComponents } from '@/utils/markdown';
import { cn } from '@/utils/cn';

interface MessageProps {
  message: MessageType;
  onEdit?: (messageId: string, newContent: string) => void;
  onDelete?: (messageId: string) => void;
  onRegenerate?: (userMessageContent: string) => void;
  onRetry?: (content: string) => void;
  isEditing?: boolean;
  onStartEdit?: (messageId: string) => void;
  onCancelEdit?: () => void;
  previousUserMessage?: string;
}

export const Message = ({
  message,
  onEdit,
  onDelete,
  onRegenerate,
  onRetry,
  isEditing,
  onStartEdit,
  onCancelEdit,
  previousUserMessage,
}: MessageProps) => {
  const [editContent, setEditContent] = useState(message.content);
  const isUser = message.role === 'user';
  const isError = message.error || message.metadata?.error;

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
  };

  const handleSaveEdit = () => {
    if (editContent.trim() && onEdit) {
      onEdit(message.id, editContent.trim());
    }
  };

  const handleCancelEdit = () => {
    setEditContent(message.content);
    onCancelEdit?.();
  };

  const handleRetry = () => {
    if (onRetry) {
      onRetry(message.content);
    }
  };

  if (isEditing) {
    return (
      <div className={cn('flex gap-3 group', isUser ? 'justify-end' : 'justify-start')}>
        <div className="flex flex-col gap-2 max-w-[80%]">
          <TextArea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            autoExpand
            maxRows={10}
            className="min-h-[60px]"
            autoFocus
            aria-label="Edit message"
          />
          <div className="flex gap-2 justify-end">
            <Button variant="secondary" size="sm" onClick={handleCancelEdit}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleSaveEdit}>
              Save
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('flex gap-3 group', isUser ? 'justify-end' : 'justify-start')}>
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center">
          <Bot className="w-5 h-5 text-white" aria-hidden="true" />
        </div>
      )}

      <div className={cn('flex flex-col gap-2 max-w-[80%]', isUser && 'items-end')}>
        <div
          className={cn(
            'px-4 py-3 rounded-2xl',
            isUser ? 'bg-userMessage text-gray-900' : 'bg-aiMessage text-gray-900',
            isError && 'bg-red-50 border border-red-200'
          )}
        >
          {isError ? (
            <ErrorMessage message={message.content} onRetry={onRetry ? handleRetry : undefined} />
          ) : (
            <div className="prose prose-sm max-w-none">
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                {message.content}
              </ReactMarkdown>
            </div>
          )}

          {message.metadata?.ticket && !isError && (
            <div className="mt-3">
              <JiraTicketCard ticket={message.metadata.ticket} />
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 px-2">
          <span className="text-xs text-gray-500" title={message.timestamp}>
            {formatTimestamp(message.timestamp)}
          </span>
          {message.isEdited && (
            <span className="text-xs text-gray-500">(edited)</span>
          )}
          {!isError && (
            <MessageActions
              onEdit={isUser ? () => onStartEdit?.(message.id) : undefined}
              onCopy={handleCopy}
              onDelete={() => onDelete?.(message.id)}
              onRegenerate={
                !isUser && previousUserMessage
                  ? () => onRegenerate?.(previousUserMessage)
                  : undefined
              }
              isUserMessage={isUser}
            />
          )}
        </div>
      </div>

      {isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
          <User className="w-5 h-5 text-gray-700" aria-hidden="true" />
        </div>
      )}
    </div>
  );
};
