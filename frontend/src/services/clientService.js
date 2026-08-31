import axiosClient from './axiosClient.js';

export const clientService = {
  // Get all clients (/api/v1/clients)
  getClients: async (filters = {}) => {
    try {
      const params = new URLSearchParams(filters);
      const res = await axiosClient.get(`/clients?${params.toString()}`);
      return res;
    } catch (error) {
      console.error('[CLIENT-SERVICE] getClients failed:', error);
      throw error;
    }
  },

  // Get client profile (/api/v1/clients/{id})
  getClient: async (clientId) => {
    try {
      const res = await axiosClient.get(`/clients/${clientId}`);
      return res;
    } catch (error) {
      console.error(`[CLIENT-SERVICE] getClient(${clientId}) failed:`, error);
      throw error;
    }
  },

  // Get client dashboard (/api/v1/clients/{id}/dashboard)
  getDashboard: async (clientId) => {
    try {
      const res = await axiosClient.get(`/clients/${clientId}/dashboard`);
      return res;
    } catch (error) {
      console.error(`[CLIENT-SERVICE] getDashboard(${clientId}) failed:`, error);
      throw error;
    }
  },

  // Update client profile (/api/v1/clients/{id})
  updateProfile: async (clientId, profileData) => {
    try {
      const res = await axiosClient.put(`/clients/${clientId}`, profileData);
      return res;
    } catch (error) {
      console.error(`[CLIENT-SERVICE] updateProfile(${clientId}) failed:`, error);
      throw error;
    }
  },

  // Get client projects (/api/v1/clients/{id}/projects)
  getProjects: async (clientId) => {
    try {
      const res = await axiosClient.get(`/clients/${clientId}/projects`);
      return res;
    } catch (error) {
      console.error(`[CLIENT-SERVICE] getProjects(${clientId}) failed:`, error);
      throw error;
    }
  }
};
