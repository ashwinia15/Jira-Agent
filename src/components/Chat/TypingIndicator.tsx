import { Bot } from 'lucide-react';

interface TypingIndicatorProps {
  status?: string | null;
}

export const TypingIndicator = ({ status }: TypingIndicatorProps) => {
  return (
    <div className="flex gap-3 items-start" role="status" aria-live="polite">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center">
        <Bot className="w-5 h-5 text-white" aria-hidden="true" />
      </div>
      
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 px-4 py-3 bg-aiMessage rounded-2xl w-fit">
          <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
        
        {status && (
          <div className="text-sm text-gray-600 px-2 animate-pulse">
            {status}
          </div>
        )}
      </div>
      
      <span className="sr-only">
        {status || 'AI is typing'}
      </span>
    </div>
  );
};
