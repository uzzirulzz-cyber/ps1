import React, { useState } from 'react';
import { useAuth } from '../../lib/auth-store';
import { Headphones, X, Send, User, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';

export function SupportChatWidget() {
  const { user, getOrCreateConversation, sendSupportMessage, conversationsList } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState('');

  if (!user || user.role !== 'CUSTOMER') return null;

  const conv = getOrCreateConversation(user);
  const currentConv = conversationsList.find(c => c.id === conv.id) || conv;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    sendSupportMessage(currentConv.id, text.trim(), user);
    setText('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      
      {/* Closed Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="p-4 rounded-full bx-blue-gradient text-white shadow-2xl bx-glow hover:scale-105 transition-all flex items-center justify-center relative"
          title="Live Customer Support"
        >
          <Headphones className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-[#050b18] animate-pulse" />
        </button>
      )}

      {/* Open Chat Window Drawer */}
      {isOpen && (
        <div className="w-80 sm:w-96 rounded-3xl bx-glass border border-[#2196f3]/40 shadow-2xl bg-[#0a1222] flex flex-col h-[460px] bx-fade-in overflow-hidden">
          
          {/* Header */}
          <div className="p-4 bg-[#050b18] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Headphones className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">BlockExchange Live Support</h4>
                <p className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Support Staff Online
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Thread */}
          <div className="flex-1 overflow-y-auto bx-scroll p-4 space-y-3">
            {currentConv.messages.length === 0 ? (
              <div className="text-center py-10 space-y-2">
                <MessageSquare className="w-8 h-8 text-gray-500 mx-auto" />
                <p className="text-xs font-bold text-white">How can we help you today?</p>
                <p className="text-[11px] text-gray-400">Type a message below to connect with a BlockExchange support specialist.</p>
              </div>
            ) : (
              currentConv.messages.map((m) => {
                const isMe = m.senderId === user.id;
                return (
                  <div key={m.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                    <div
                      className={`max-w-[80%] p-3 rounded-2xl text-xs space-y-1 ${
                        isMe
                          ? 'bg-[#007bff] text-white rounded-br-none'
                          : 'bg-[#1e3a5f] text-gray-100 rounded-bl-none border border-white/10'
                      }`}
                    >
                      <p className="font-semibold text-[10px] opacity-80">{m.senderName}</p>
                      <p className="leading-relaxed">{m.text}</p>
                      <p className="text-[9px] opacity-60 text-right font-mono">
                        {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-3 bg-[#050b18] border-t border-white/10 flex items-center gap-2">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 bg-white/5 border border-white/15 focus:border-[#007bff] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
            />
            <button
              type="submit"
              className="p-2 rounded-xl bg-[#007bff] text-white hover:opacity-90 flex-shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

    </div>
  );
}
