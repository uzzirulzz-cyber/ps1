import React, { useState } from 'react';
import { useAuth } from '../../../lib/auth-store';
import { MessageSquare, Send, User, CheckCheck, Clock } from 'lucide-react';
import { toast } from 'sonner';

export function AdminMessagesSection() {
  const { conversationsList, sendSupportMessage, user } = useAuth();
  const [selectedConvId, setSelectedConvId] = useState<string | null>(
    conversationsList.length > 0 ? conversationsList[0].id : null
  );
  const [replyText, setReplyText] = useState('');

  const activeConv = conversationsList.find(c => c.id === selectedConvId);

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || !selectedConvId || !user) return;

    sendSupportMessage(selectedConvId, replyText.trim(), user);
    setReplyText('');
    toast.success('Support message sent to customer.');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-[#00d2ff]" />
            Customer Messages & Live Support Inbox
          </h2>
          <p className="text-xs text-gray-400">Respond to customer support tickets in real-time.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[550px]">
        
        {/* Left: Conversations List */}
        <div className="lg:col-span-4 rounded-3xl bx-glass border border-white/10 p-4 space-y-2 overflow-y-auto bx-scroll">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2 px-2">Customer Threads</h3>
          {conversationsList.length === 0 ? (
            <p className="text-xs text-gray-500 p-4">No support messages yet.</p>
          ) : (
            conversationsList.map((conv) => {
              const isSelected = conv.id === selectedConvId;
              return (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConvId(conv.id)}
                  className={`w-full p-3 rounded-2xl text-left transition-all space-y-1 ${
                    isSelected
                      ? 'bg-[#007bff]/20 border border-[#00d2ff]/40 shadow-md'
                      : 'bg-white/5 hover:bg-white/10 border border-white/5'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{conv.customerName}</span>
                    <span className="text-[10px] text-gray-400 font-mono">
                      {new Date(conv.lastMessageAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-300 truncate">{conv.lastMessageText}</p>
                  <p className="text-[10px] text-gray-500 font-mono">{conv.customerEmail}</p>
                </button>
              );
            })
          )}
        </div>

        {/* Right: Message Thread & Reply Composer */}
        <div className="lg:col-span-8 rounded-3xl bx-glass border border-white/10 p-6 flex flex-col justify-between">
          {activeConv ? (
            <>
              {/* Thread Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-white">{activeConv.customerName}</h3>
                  <p className="text-[11px] text-[#00d2ff] font-mono">{activeConv.customerEmail}</p>
                </div>
                <span className="text-[10px] px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-bold">
                  ACTIVE SUPPORT CHAT
                </span>
              </div>

              {/* Message Bubble List */}
              <div className="flex-1 overflow-y-auto bx-scroll my-4 space-y-3 pr-2">
                {activeConv.messages.length === 0 ? (
                  <p className="text-xs text-gray-500 text-center py-8">No messages in this thread.</p>
                ) : (
                  activeConv.messages.map((msg) => {
                    const isAdmin = msg.senderRole === 'SUPER_ADMIN' || msg.senderRole === 'SUB_AGENT';
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isAdmin ? 'items-end' : 'items-start'}`}
                      >
                        <div
                          className={`max-w-[75%] p-3 rounded-2xl text-xs space-y-1 ${
                            isAdmin
                              ? 'bg-[#007bff] text-white rounded-br-none shadow-md'
                              : 'bg-[#1e3a5f] text-gray-100 rounded-bl-none border border-white/10'
                          }`}
                        >
                          <p className="font-semibold text-[10px] opacity-80">{msg.senderName}</p>
                          <p className="leading-relaxed">{msg.text}</p>
                          <p className="text-[9px] opacity-70 text-right font-mono">
                            {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Reply Form */}
              <form onSubmit={handleSendReply} className="flex items-center gap-2 pt-2 border-t border-white/10">
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Type official support reply..."
                  className="flex-1 bg-[#050b18]/90 border border-white/15 focus:border-[#007bff] rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bx-blue-gradient bx-glow hover:opacity-95 flex items-center gap-1.5"
                >
                  <Send className="w-4 h-4" />
                  Reply
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 space-y-2">
              <MessageSquare className="w-10 h-10 text-gray-600" />
              <p className="text-xs">Select a customer conversation from the list to view and reply.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
