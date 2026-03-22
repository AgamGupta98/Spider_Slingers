import { useState, useEffect, useRef } from 'react';
import { Send, Mic, MessageCircle } from 'lucide-react';
import { backend } from '../store/store';
import './ChatInterface.css';

export default function ChatInterface({ conversationId }) {
  const [messages, setMessages] = useState(() => backend.getMessages(conversationId));
  const [inputValue, setInputValue] = useState('');
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef(null);

  // Initialize speech recognition
  const recognition = useRef(null);
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognition.current = new SpeechRecognition();
        recognition.current.continuous = false;
        recognition.current.onresult = (event) => {
          const transcript = Array.from(event.results)
            .map((result) => result[0].transcript)
            .join('');
          setInputValue((prev) => prev + transcript);
          setIsListening(false);
        };
        recognition.current.onerror = () => {
          setIsListening(false);
        };
      }
    }
  }, []);

  // Subscribe to message updates
  useEffect(() => {
    const unsubscribe = backend.subscribeToMessages(conversationId, (newMessages) => {
      setMessages(newMessages);
    });

    return unsubscribe;
  }, [conversationId]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      backend.sendMessage(conversationId, inputValue.trim(), 'You', 'citizen');
      setInputValue('');
    }
  };

  const handleVoiceInput = () => {
    if (recognition.current) {
      if (isListening) {
        recognition.current.stop();
        setIsListening(false);
      } else {
        recognition.current.start();
        setIsListening(true);
      }
    }
  };

  return (
    <div className="chat-interface">
      {/* Messages Container */}
      <div className="messages-container">
        {messages.length === 0 ? (
          <div className="empty-chat">
            <MessageCircle size={40} className="text-muted" />
            <p>No messages yet. Start a conversation!</p>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`message ${msg.userRole === 'citizen' && msg.sender === 'You' ? 'sent' : 'received'}`}
            >
              <div className="message-bubble">
                <p>{msg.text}</p>
                <span className="message-time">{msg.timestamp}</span>
              </div>
              <span className="message-sender">{msg.sender}</span>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form onSubmit={handleSendMessage} className="message-input-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type your message..."
          className="message-input"
          maxLength={500}
        />
        
        <button
          type="button"
          onClick={handleVoiceInput}
          className={`voice-btn ${isListening ? 'listening' : ''}`}
          aria-label="Voice input"
          title={isListening ? 'Stop listening' : 'Start listening'}
        >
          <Mic size={18} />
        </button>

        <button type="submit" className="send-btn" aria-label="Send message">
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
