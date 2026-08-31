import axiosClient from './axiosClient.js';

export const userService = {
  // Get user profile (/api/v1/users/{id})
  getProfile: async (userId) => {
    try {
      const res = await axiosClient.get(`/users/${userId}`);
      return res;
    } catch (error) {
      console.error(`[USER-SERVICE] getProfile(${userId}) failed:`, error);
      throw error;
    }
  },

  // Update user profile (/api/v1/users/{id})
  updateProfile: async (userId, profileData) => {
    try {
      const res = await axiosClient.put(`/users/${userId}`, profileData);
      return res;
    } catch (error) {
      console.error(`[USER-SERVICE] updateProfile(${userId}) failed:`, error);
      throw error;
    }
  },

  // Get user reviews (/api/v1/users/{id}/reviews)
  getReviews: async (userId) => {
    try {
      const res = await axiosClient.get(`/users/${userId}/reviews`);
      return res;
    } catch (error) {
      console.error(`[USER-SERVICE] getReviews(${userId}) failed:`, error);
      throw error;
    }
  },

  // Upload profile picture (/api/v1/users/{id}/avatar)
  uploadProfilePicture: async (userId, file) => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await axiosClient.post(`/users/${userId}/avatar`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return res;
    } catch (error) {
      console.error(`[USER-SERVICE] uploadProfilePicture(${userId}) failed:`, error);
      throw error;
    }
  },

  // Get user settings (/api/v1/users/{id}/settings)
  getSettings: async (userId) => {
    try {
      const res = await axiosClient.get(`/users/${userId}/settings`);
      return res;
    } catch (error) {
      console.error(`[USER-SERVICE] getSettings(${userId}) failed:`, error);
      throw error;
    }
  },

  // Update user settings (/api/v1/users/{id}/settings)
  updateSettings: async (userId, settings) => {
    try {
      const res = await axiosClient.put(`/users/${userId}/settings`, settings);
      return res;
    } catch (error) {
      console.error(`[USER-SERVICE] updateSettings(${userId}) failed:`, error);
      throw error;
    }
  }
};
