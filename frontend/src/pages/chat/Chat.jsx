import React, { useContext, useState, useEffect } from 'react';
import { Send, Paperclip, CheckCheck, Circle, MessageSquare } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { messageService } from '../../services/messageService.js';
import { getSharedMessages } from '../../utils/sharedChatStore.js';

export default function Chat() {
  const { user } = useContext(AuthContext);
  const currentUserId = user?.email || 'freelancer1@skillbid.com';
  const currentUserRole = user?.role || 'ROLE_FREELANCER';

  // Get role-allowed contacts
  const contacts = messageService.getRoleContacts(currentUserRole);
  const [activeContact, setActiveContact] = useState(contacts[0] || null);
  const [messages, setMessages] = useState([]);
  const [inputMsg, setInputMsg] = useState('');

  // Helper to build deterministic conversationId shared between two users
  const getConversationId = (contact) => {
    if (!contact) return '';
    const ids = [currentUserId, contact.id].sort();
    return `conv-${ids[0]}-${ids[1]}`;
  };

  // Sync messages for selected conversation
  const loadMessages = () => {
    if (!activeContact) return;
    const convId = getConversationId(activeContact);
    const all = getSharedMessages();
    const filtered = all.filter(m => m.conversationId === convId);
    setMessages(filtered);
    // Mark conversation as read for receiver
    messageService.markAsRead(convId, currentUserId);
  };

  // Polling & Real-time storage listeners
  useEffect(() => {
    loadMessages();

    const handleUpdate = () => loadMessages();
    window.addEventListener('storage', handleUpdate);
    window.addEventListener('skillbid_chat_updated', handleUpdate);

    // 2-second short polling interval for instant cross-tab sync
    const interval = setInterval(loadMessages, 2000);

    return () => {
      window.removeEventListener('storage', handleUpdate);
      window.removeEventListener('skillbid_chat_updated', handleUpdate);
      clearInterval(interval);
    };
  }, [activeContact, currentUserId]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputMsg.trim() || !activeContact) return;

    const convId = getConversationId(activeContact);
    const payload = {
      conversationId: convId,
      senderId: currentUserId,
      receiverId: activeContact.id,
      senderRole: currentUserRole,
      receiverRole: activeContact.role,
      senderName: user?.name || currentUserId.split('@')[0],
      receiverName: activeContact.name,
      message: inputMsg.trim()
    };

    messageService.sendMessage(payload);
    setInputMsg('');
    loadMessages();
  };

  // Helper for last message preview & unread count per contact
  const getContactMeta = (contact) => {
    const convId = getConversationId(contact);
    const all = getSharedMessages();
    const convMessages = all.filter(m => m.conversationId === convId);
    const lastMsg = convMessages[convMessages.length - 1];
    const unreadCount = convMessages.filter(m => m.receiverId === currentUserId && m.status !== 'READ').length;
    return { lastMsgText: lastMsg ? lastMsg.message : 'No messages yet', unreadCount };
  };

  return (
    <div className="h-[calc(100vh-160px)] max-w-6xl mx-auto flex gap-6">
      {/* Contact List */}
      <Card className="w-80 shrink-0 p-4 space-y-4 flex flex-col">
        <h2 className="text-base font-bold text-white px-2">Active Conversations</h2>
        <div className="space-y-1 flex-1 overflow-y-auto">
          {contacts.map((contact) => {
            const isSelected = activeContact?.id === contact.id;
            const { lastMsgText, unreadCount } = getContactMeta(contact);
            return (
              <button
                key={contact.id}
                onClick={() => setActiveContact(contact)}
                className={`w-full p-3 rounded-xl flex items-center justify-between text-left transition-all ${
                  isSelected ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-dark-300 hover:bg-dark-800'
                }`}
              >
                <div className="flex-1 min-w-0 pr-2">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold truncate">{contact.name}</p>
                    {unreadCount > 0 && !isSelected && (
                      <span className="px-1.5 py-0.5 text-[10px] font-bold bg-emerald-500 text-white rounded-full">
                        {unreadCount}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] opacity-75 truncate">{lastMsgText}</p>
                </div>
                <Circle className="w-2.5 h-2.5 text-emerald-400 fill-emerald-400 shrink-0" />
              </button>
            );
          })}
        </div>
      </Card>

      {/* Chat Window */}
      <Card className="flex-1 p-6 flex flex-col justify-between">
        {/* Header */}
        <div className="pb-4 border-b border-dark-800 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white">{activeContact?.name || 'Select Contact'}</h2>
            <p className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
              <Circle className="w-2 h-2 fill-emerald-400" /> Online • {activeContact?.subtitle || 'Active Contract'}
            </p>
          </div>
        </div>

        {/* Messages Stream */}
        <div className="flex-1 py-4 space-y-3 overflow-y-auto">
          {messages.length === 0 ? (
            <div className="text-center py-16 text-dark-400 text-xs">
              No messages yet. Send a message to start conversation.
            </div>
          ) : (
            messages.map((m) => {
              const isMe = m.senderId === currentUserId;
              const formattedTime = m.timestamp ? new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now';
              return (
                <div key={m.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-md p-3.5 rounded-2xl text-xs leading-relaxed ${
                    isMe ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-dark-800 text-dark-100 rounded-bl-none'
                  }`}>
                    <p>{m.message}</p>
                  </div>
                  <span className="text-[10px] text-dark-400 mt-1 flex items-center gap-1">
                    {formattedTime} {isMe && <CheckCheck className="w-3 h-3 text-indigo-400" />}
                  </span>
                </div>
              );
            })
          )}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="pt-4 border-t border-dark-800 flex items-center gap-3">
          <button type="button" className="p-2 text-dark-400 hover:text-white"><Paperclip className="w-5 h-5" /></button>
          <Input
            placeholder={`Message ${activeContact?.name || 'contact'}...`}
            value={inputMsg}
            onChange={(e) => setInputMsg(e.target.value)}
            className="flex-1"
          />
          <Button type="submit" icon={Send}>Send</Button>
        </form>
      </Card>
    </div>
  );
}
