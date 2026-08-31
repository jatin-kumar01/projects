import axiosClient from './axiosClient.js';

export const notificationService = {
  // Get notifications for user (/api/v1/notifications)
  getNotifications: async (userId) => {
    try {
      const res = await axiosClient.get(`/notifications?userId=${userId}`);
      return res;
    } catch (error) {
      console.error(`[NOTIFICATION-SERVICE] getNotifications(${userId}) failed:`, error);
      throw error;
    }
  },

  // Get unread count (/api/v1/notifications/unread-count)
  getUnreadCount: async (userId) => {
    try {
      const res = await axiosClient.get(`/notifications/unread-count?userId=${userId}`);
      return res;
    } catch (error) {
      console.error(`[NOTIFICATION-SERVICE] getUnreadCount(${userId}) failed:`, error);
      throw error;
    }
  },

  // Mark as read (/api/v1/notifications/{id}/read)
  markAsRead: async (notificationId) => {
    try {
      const res = await axiosClient.put(`/notifications/${notificationId}/read`);
      return res;
    } catch (error) {
      console.error(`[NOTIFICATION-SERVICE] markAsRead(${notificationId}) failed:`, error);
      throw error;
    }
  },

  // Mark all as read (/api/v1/notifications/mark-all-read)
  markAllAsRead: async (userId) => {
    try {
      const res = await axiosClient.put(`/notifications/mark-all-read?userId=${userId}`);
      return res;
    } catch (error) {
      console.error(`[NOTIFICATION-SERVICE] markAllAsRead(${userId}) failed:`, error);
      throw error;
    }
  },

  // Delete notification (/api/v1/notifications/{id})
  deleteNotification: async (notificationId) => {
    try {
      const res = await axiosClient.delete(`/notifications/${notificationId}`);
      return res;
    } catch (error) {
      console.error(`[NOTIFICATION-SERVICE] deleteNotification(${notificationId}) failed:`, error);
      throw error;
    }
  },

  // Create notification (/api/v1/notifications)
  createNotification: async (notificationData) => {
    try {
      const res = await axiosClient.post('/notifications', notificationData);
      return res;
    } catch (error) {
      console.error('[NOTIFICATION-SERVICE] createNotification failed:', error);
      throw error;
    }
  }
};
