import axiosClient from './axiosClient.js';

export const adminService = {
  // Get Executive Platform Statistics (/api/v1/admin/stats)
  getPlatformStats: async () => {
    try {
      const res = await axiosClient.get('/admin/stats');
      return res;
    } catch (error) {
      console.error('[ADMIN-SERVICE] Platform stats fetch failed:', error);
      throw error;
    }
  },

  // Moderate user account status (/api/v1/admin/users/{userId}/status)
  updateUserStatus: async (userId, active, reason = '') => {
    try {
      const res = await axiosClient.put(`/admin/users/${userId}/status`, null, {
        params: { active, reason }
      });
      return res;
    } catch (error) {
      console.error(`[ADMIN-SERVICE] updateUserStatus(${userId}) failed:`, error);
      throw error;
    }
  },

  // Fetch admin audit logs (/api/v1/admin/audit-logs)
  getAuditLogs: async (page = 0, size = 20) => {
    try {
      const res = await axiosClient.get('/admin/audit-logs', {
        params: { page, size }
      });
      return res;
    } catch (error) {
      console.error('[ADMIN-SERVICE] getAuditLogs failed:', error);
      throw error;
    }
  }
};
