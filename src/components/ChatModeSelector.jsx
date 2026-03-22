import { Headphones, Zap, Users } from 'lucide-react';
import './ChatModeSelector.css';

export default function ChatModeSelector({ activeMode, onModeChange, unreadCounts }) {
  const modes = [
    {
      id: 'admin',
      label: 'Admin Support',
      icon: Headphones,
      description: 'Chat with support team'
    },
    {
      id: 'ai',
      label: 'AI Assistant',
      icon: Zap,
      description: 'Chat with AI'
    },
    {
      id: 'community',
      label: 'Community',
      icon: Users,
      description: 'Community discussion'
    }
  ];

  return (
    <div className="chat-mode-selector">
      {modes.map((mode) => {
        const Icon = mode.icon;
        const unread = unreadCounts[mode.id] || 0;
        
        return (
          <button
            key={mode.id}
            onClick={() => onModeChange(mode.id)}
            className={`mode-button ${activeMode === mode.id ? 'active' : ''}`}
            title={mode.description}
          >
            <Icon size={18} />
            <span className="mode-label">{mode.label}</span>
            {unread > 0 && (
              <span className="unread-badge">{unread}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
