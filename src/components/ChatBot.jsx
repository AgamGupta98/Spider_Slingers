import { useState, useEffect } from 'react';
import { MessageCircle, X, ChevronDown } from 'lucide-react';
import { backend } from '../store/store';
import ChatInterface from './ChatInterface';
import ChatModeSelector from './ChatModeSelector';
import './ChatBot.css';

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMode, setActiveMode] = useState('admin');
  const [unreadCounts, setUnreadCounts] = useState({ admin: 0, ai: 0, community: 0 });

  useEffect(() => {
    // Subscribe to unread message updates
    const checkUnread = () => {
      setUnreadCounts({
        admin: backend.getUnreadCount('admin'),
        ai: backend.getUnreadCount('ai'),
        community: backend.getUnreadCount('community')
      });
    };

    // Check unread count whenever chat mode changes or new messages arrive
    const unsubscribe1 = backend.subscribeToMessages('admin', () => checkUnread());
    const unsubscribe2 = backend.subscribeToMessages('ai', () => checkUnread());
    const unsubscribe3 = backend.subscribeToMessages('community', () => checkUnread());

    checkUnread();

    return () => {
      unsubscribe1();
      unsubscribe2();
      unsubscribe3();
    };
  }, []);

  const totalUnread = unreadCounts.admin + unreadCounts.ai + unreadCounts.community;

  const handleModeChange = (mode) => {
    setActiveMode(mode);
    // Mark messages as read when opening chat
    backend.markAsRead(mode);
  };

  return (
    <div className="chatbot-widget">
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="chatbot-fab"
          aria-label="Open chat"
        >
          <MessageCircle size={24} />
          {totalUnread > 0 && (
            <span className="chatbot-badge">{totalUnread}</span>
          )}
        </button>
      )}

      {/* Chat Panel */}
      {isOpen && (
        <div className="chatbot-panel">
          {/* Header */}
          <div className="chatbot-header">
            <div>
              <h3>One Smart Chat</h3>
              <p className="chat-mode-label">Mode: {activeMode.charAt(0).toUpperCase() + activeMode.slice(1)}</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="close-btn"
              aria-label="Close chat"
            >
              <X size={20} />
            </button>
          </div>

          {/* Mode Selector */}
          <ChatModeSelector 
            activeMode={activeMode} 
            onModeChange={handleModeChange}
            unreadCounts={unreadCounts}
          />

          {/* Chat Interface */}
          <ChatInterface conversationId={activeMode} />
        </div>
      )}
    </div>
  );
}
