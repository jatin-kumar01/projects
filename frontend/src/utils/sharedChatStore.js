// Single Shared Conversation Store across all roles and tabs

const CHAT_STORAGE_KEY = 'skillbid_shared_chat_messages';

export const resetSharedChatStore = () => {
  try {
    localStorage.removeItem(CHAT_STORAGE_KEY);
    window.dispatchEvent(new Event('skillbid_chat_updated'));
  } catch (e) {
    // Ignore error
  }
};

export const getSharedMessages = () => {
  const data = localStorage.getItem(CHAT_STORAGE_KEY);
  if (!data) {
    return [];
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return [];
  }
};

export const saveSharedMessage = (messagePayload) => {
  const allMessages = getSharedMessages();
  const newMessage = {
    id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
    timestamp: new Date().toISOString(),
    status: 'SENT',
    ...messagePayload
  };
  const updated = [...allMessages, newMessage];
  localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(updated));
  
  // Dispatch custom storage event for single window updates
  window.dispatchEvent(new Event('skillbid_chat_updated'));
  return newMessage;
};

export const markConversationAsRead = (conversationId, currentUserId) => {
  const allMessages = getSharedMessages();
  let updated = false;
  const newMessages = allMessages.map(m => {
    if (m.conversationId === conversationId && m.receiverId === currentUserId && m.status !== 'READ') {
      updated = true;
      return { ...m, status: 'READ' };
    }
    return m;
  });
  if (updated) {
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(newMessages));
    window.dispatchEvent(new Event('skillbid_chat_updated'));
  }
};
