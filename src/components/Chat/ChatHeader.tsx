import { Menu, Plus } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface ChatHeaderProps {
  title: string;
  onNewChat: () => void;
  onToggleSidebar: () => void;
}

export const ChatHeader = ({ title, onNewChat, onToggleSidebar }: ChatHeaderProps) => {
  return (
    <header className="border-b border-gray-200 bg-white px-4 py-3" role="banner">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleSidebar}
            aria-label="Toggle conversation history"
            data-testid="toggle-sidebar-button"
          >
            <Menu className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-semibold text-gray-900">{title}</h1>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={onNewChat}
          className="flex items-center gap-2"
          aria-label="Start new chat"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">New Chat</span>
        </Button>
      </div>
    </header>
  );
};
