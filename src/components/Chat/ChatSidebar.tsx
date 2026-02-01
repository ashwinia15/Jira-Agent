import { MessageSquare, Trash2, X } from 'lucide-react';
import { Conversation } from '@/types/chat.types';
import { Button } from '@/components/ui/Button';
import { formatTimestamp } from '@/utils/formatters';
import { cn } from '@/utils/cn';

interface ChatSidebarProps {
  conversations: Conversation[];
  activeConversationId: string | null;
  onSelectConversation: (id: string) => void;
  onDeleteConversation: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const ChatSidebar = ({
  conversations,
  activeConversationId,
  onSelectConversation,
  onDeleteConversation,
  isOpen,
  onClose,
}: ChatSidebarProps) => {
  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this conversation?')) {
      onDeleteConversation(id);
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed lg:static inset-y-0 left-0 z-50 w-80 bg-sidebar border-r border-gray-200 flex flex-col transition-transform duration-300',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
        aria-label="Conversation list"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Conversations</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Conversation list */}
        <div className="flex-1 overflow-y-auto">
          {conversations.length === 0 ? (
            <div className="p-4 text-center text-gray-500 text-sm">
              No conversations yet. Start a new chat!
            </div>
          ) : (
            <div className="p-2">
              {conversations.map((conversation) => (
                <button
                  key={conversation.id}
                  onClick={() => {
                    onSelectConversation(conversation.id);
                    onClose();
                  }}
                  className={cn(
                    'w-full flex items-start gap-3 p-3 rounded-lg text-left transition-colors group',
                    activeConversationId === conversation.id
                      ? 'bg-primary-100 text-primary-900'
                      : 'hover:bg-gray-100 text-gray-700'
                  )}
                  aria-label={`Select conversation: ${conversation.title}`}
                  aria-current={activeConversationId === conversation.id ? 'true' : undefined}
                >
                  <MessageSquare
                    className={cn(
                      'w-5 h-5 flex-shrink-0 mt-0.5',
                      activeConversationId === conversation.id
                        ? 'text-primary-600'
                        : 'text-gray-500'
                    )}
                    aria-hidden="true"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate mb-1">
                      {conversation.title}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatTimestamp(conversation.updatedAt)}
                    </p>
                  </div>
                  <button
                    onClick={(e) => handleDelete(e, conversation.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-100 rounded"
                    aria-label={`Delete conversation: ${conversation.title}`}
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            Last {Math.min(conversations.length, 10)} messages displayed
          </p>
        </div>
      </aside>
    </>
  );
};
