import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { ChatHeader } from './ChatHeader';
import { ChatSidebar } from './ChatSidebar';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';
import { useChat } from '@/hooks/useChat';
import { setSidebarOpen } from '@/store/chatSlice';
import { selectSidebarOpen } from '@/store/selectors';

export const ChatWindow = () => {
  const dispatch = useDispatch();
  const sidebarOpen = useSelector(selectSidebarOpen);

  const {
    activeConversation,
    allConversations,
    recentMessages,
    isTyping,
    editingMessageId,
    streamingStatus,
    createConversation,
    selectConversation,
    deleteConversation,
    sendMessage,
    editMessage,
    deleteMessage,
    regenerateResponse,
    retryMessage,
    startEditing,
    cancelEditing,
  } = useChat();

  // Create initial conversation if none exists
  useEffect(() => {
    if (allConversations.length === 0) {
      createConversation();
    }
  }, []);

  const handleToggleSidebar = () => {
    dispatch(setSidebarOpen(!sidebarOpen));
  };

  const handleCloseSidebar = () => {
    dispatch(setSidebarOpen(false));
  };

  const handleNewChat = () => {
    createConversation();
  };

  const handleSendMessage = (message: string) => {
    // Auto-create conversation if none exists
    if (!activeConversation) {
      createConversation();
      // Wait a tick for the conversation to be created, then send
      setTimeout(() => sendMessage(message), 0);
    } else {
      sendMessage(message);
    }
  };

  return (
    <div className="flex h-screen bg-white">
      <ChatSidebar
        conversations={allConversations}
        activeConversationId={activeConversation?.id || null}
        onSelectConversation={selectConversation}
        onDeleteConversation={deleteConversation}
        isOpen={sidebarOpen}
        onClose={handleCloseSidebar}
      />

      <main className="flex-1 flex flex-col min-w-0" role="main">
        <ChatHeader
          title="Jira Assistant"
          onNewChat={handleNewChat}
          onToggleSidebar={handleToggleSidebar}
        />

        <MessageList
          messages={recentMessages}
          isTyping={isTyping}
          streamingStatus={streamingStatus}
          onEditMessage={editMessage}
          onDeleteMessage={deleteMessage}
          onRegenerateResponse={regenerateResponse}
          onRetryMessage={retryMessage}
          editingMessageId={editingMessageId}
          onStartEdit={startEditing}
          onCancelEdit={cancelEditing}
        />

        <MessageInput
          onSend={handleSendMessage}
          disabled={isTyping}
        />
      </main>
    </div>
  );
};
