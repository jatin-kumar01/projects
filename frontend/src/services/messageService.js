import axiosClient from './axiosClient.js';
import { getSharedMessages, saveSharedMessage, markConversationAsRead } from '../utils/sharedChatStore.js';

export const messageService = {
  // Get contacts available for current user's role
  getRoleContacts: (currentUserRole) => {
    const role = (currentUserRole || '').replace('ROLE_', '').toUpperCase();

    if (role === 'FREELANCER') {
      // Freelancer can chat ONLY with Clients
      return [
        { id: 'client1@skillbid.com', name: 'TechCorp Global', role: 'ROLE_CLIENT', subtitle: 'Employer • Active Project', online: true },
        { id: 'client2@skillbid.com', name: 'DevStudio LLC', role: 'ROLE_CLIENT', subtitle: 'Employer • Contact', online: true }
      ];
    } else if (role === 'CLIENT') {
      // Client can chat with Freelancers AND Admin
      return [
        { id: 'freelancer1@skillbid.com', name: 'Alex Morgan', role: 'ROLE_FREELANCER', subtitle: 'Senior Full Stack Engineer', online: true },
        { id: 'admin@skillbid.com', name: 'System Administrator', role: 'ROLE_ADMIN', subtitle: 'SkillBid Support & Verification', online: true }
      ];
    } else if (role === 'ADMIN') {
      // Admin can chat with Clients AND Freelancers
      return [
        { id: 'client1@skillbid.com', name: 'TechCorp Global', role: 'ROLE_CLIENT', subtitle: 'Employer Account', online: true },
        { id: 'freelancer1@skillbid.com', name: 'Alex Morgan', role: 'ROLE_FREELANCER', subtitle: 'Freelancer Engineer', online: true }
      ];
    }
    return [];
  },

  // Get messages for conversation
  getMessages: async (conversationId) => {
    try {
      const res = await axiosClient.get(`/chat/project/${conversationId}`);
      if (res && res.data) return { success: true, data: res.data };
    } catch (err) {
      console.warn('[MESSAGE-SERVICE] Real backend endpoint fallback to shared store:', err);
    }
    const all = getSharedMessages();
    const filtered = all.filter(m => m.conversationId === conversationId);
    return { success: true, data: filtered };
  },

  // Send message
  sendMessage: async (payload) => {
    try {
      await axiosClient.post('/chat', {
        projectId: payload.conversationId,
        message: payload.message
      });
    } catch (err) {
      console.warn('[MESSAGE-SERVICE] Real backend post fallback to shared store:', err);
    }
    const sent = saveSharedMessage(payload);
    return { success: true, data: sent };
  },

  // Mark conversation read
  markAsRead: (conversationId, userId) => {
    markConversationAsRead(conversationId, userId);
  },

  // Get unread count for current user
  getUnreadCount: (userId) => {
    const all = getSharedMessages();
    return all.filter(m => m.receiverId === userId && m.status !== 'READ').length;
  }
};
