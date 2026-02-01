import { useState, KeyboardEvent } from 'react';
import { Send } from 'lucide-react';
import { TextArea } from '@/components/ui/TextArea';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';

interface MessageInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

const MAX_CHARACTERS = 4000;
const SHOW_COUNTER_AT = 3800;

export const MessageInput = ({
  onSend,
  disabled = false,
  placeholder = 'Message Jira Assistant...',
}: MessageInputProps) => {
  const [message, setMessage] = useState('');
  const characterCount = message.length;
  const showCounter = characterCount >= SHOW_COUNTER_AT;
  const isOverLimit = characterCount > MAX_CHARACTERS;

  const handleSend = () => {
    if (message.trim() && !disabled && !isOverLimit) {
      onSend(message.trim());
      setMessage('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t border-gray-200 bg-white p-4">
      <div className="max-w-4xl mx-auto">
        <div className="relative flex items-end gap-2">
          <TextArea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            autoExpand
            maxRows={5}
            className="flex-1 resize-none"
            aria-label="Message input"
            aria-describedby={showCounter ? 'character-count' : undefined}
          />
          <Button
            onClick={handleSend}
            disabled={disabled || !message.trim() || isOverLimit}
            variant="primary"
            size="sm"
            className="h-10 px-4 flex-shrink-0"
            aria-label="Send message"
            data-testid="send-message-button"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex items-center justify-between mt-2 px-2">
          <p className="text-xs text-gray-500">
            Press <kbd className="px-1.5 py-0.5 bg-gray-100 border border-gray-300 rounded text-xs">Enter</kbd> to send,{' '}
            <kbd className="px-1.5 py-0.5 bg-gray-100 border border-gray-300 rounded text-xs">Shift + Enter</kbd> for new line
          </p>
          {showCounter && (
            <span
              id="character-count"
              className={cn(
                'text-xs font-medium',
                isOverLimit ? 'text-red-600' : 'text-gray-500'
              )}
              aria-live="polite"
            >
              {characterCount} / {MAX_CHARACTERS}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
