export const TypingIndicator = () => {
  return (
    <div className="flex items-center gap-1 px-4 py-3 bg-aiMessage rounded-2xl w-fit" role="status" aria-label="AI is typing">
      <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
      <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
      <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
      <span className="sr-only">AI is typing</span>
    </div>
  );
};
