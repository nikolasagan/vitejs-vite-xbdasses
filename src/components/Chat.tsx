import React, { useState, useEffect, useRef } from 'react';
import { Send } from 'lucide-react';
import { ChatMessage } from '../types';
import { api } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import Button from './Button';

interface ChatProps {
  tripId: string;
}

export default function Chat({ tripId }: ChatProps) {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadMessages = async () => {
      try {
        const data = await api.getChatMessages(tripId);
        setMessages(data);
      } catch (error) {
        console.error('Failed to load messages:', error);
      } finally {
        setLoading(false);
      }
    };

    loadMessages();
  }, [tripId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !user) return;

    try {
      const message = await api.sendMessage(tripId, newMessage);
      setMessages(prev => [...prev, message]);
      setNewMessage('');
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-white/60">Loading chat...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto space-y-4 p-4">
        {messages.length === 0 ? (
          <div className="text-center text-white/60 py-8">
            No messages yet. Start the conversation!
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`flex space-x-3 ${
                message.userId === user?.id ? 'justify-end' : 'justify-start'
              }`}
            >
              {message.userId !== user?.id && (
                <div className="flex-shrink-0">
                  <span className="text-lg">{message.userAvatar}</span>
                </div>
              )}
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.userId === user?.id
                    ? 'bg-primary-500 text-white'
                    : 'bg-white/10 text-white'
                }`}
              >
                {message.userId !== user?.id && (
                  <div className="text-xs text-white/60 mb-1">{message.userName}</div>
                )}
                <p className="text-sm">{message.message}</p>
                <div className="text-xs text-white/50 mt-1">
                  {new Date(message.timestamp).toLocaleTimeString()}
                </div>
              </div>
              {message.userId === user?.id && (
                <div className="flex-shrink-0">
                  <span className="text-lg">{message.userAvatar}</span>
                </div>
              )}
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {user && (
        <div className="border-t border-white/10 p-4">
          <form onSubmit={handleSendMessage} className="flex space-x-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <Button type="submit" disabled={!newMessage.trim()}>
              <Send size={16} />
            </Button>
          </form>
        </div>
      )}

      {!user && (
        <div className="border-t border-white/10 p-4 text-center text-white/60">
          Sign in to join the conversation
        </div>
      )}
    </div>
  );
}
