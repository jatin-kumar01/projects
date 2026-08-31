import axiosClient from './axiosClient.js';

export const freelancerService = {
  // Get all freelancers (/api/v1/freelancers)
  getFreelancers: async (filters = {}) => {
    try {
      const params = new URLSearchParams();
      if (filters.skill) params.append('skill', filters.skill);
      if (filters.minRating) params.append('minRating', filters.minRating);
      if (filters.search) params.append('search', filters.search);

      const res = await axiosClient.get(`/freelancers?${params.toString()}`);
      return res;
    } catch (error) {
      console.error('[FREELANCER-SERVICE] getFreelancers failed:', error);
      throw error;
    }
  },

  // Get freelancer profile (/api/v1/freelancers/{id})
  getFreelancer: async (freelancerId) => {
    try {
      const res = await axiosClient.get(`/freelancers/${freelancerId}`);
      return res;
    } catch (error) {
      console.error(`[FREELANCER-SERVICE] getFreelancer(${freelancerId}) failed:`, error);
      throw error;
    }
  },

  // Get freelancer portfolio (/api/v1/freelancers/{id}/portfolio)
  getPortfolio: async (freelancerId) => {
    try {
      const res = await axiosClient.get(`/freelancers/${freelancerId}/portfolio`);
      return res;
    } catch (error) {
      console.error(`[FREELANCER-SERVICE] getPortfolio(${freelancerId}) failed:`, error);
      throw error;
    }
  },

  // Update freelancer profile (/api/v1/freelancers/{id})
  updateProfile: async (freelancerId, profileData) => {
    try {
      const res = await axiosClient.put(`/freelancers/${freelancerId}`, profileData);
      return res;
    } catch (error) {
      console.error(`[FREELANCER-SERVICE] updateProfile(${freelancerId}) failed:`, error);
      throw error;
    }
  },

  // Add portfolio item (/api/v1/freelancers/{id}/portfolio)
  addPortfolioItem: async (freelancerId, item) => {
    try {
      const res = await axiosClient.post(`/freelancers/${freelancerId}/portfolio`, item);
      return res;
    } catch (error) {
      console.error(`[FREELANCER-SERVICE] addPortfolioItem(${freelancerId}) failed:`, error);
      throw error;
    }
  },

  // Delete portfolio item (/api/v1/freelancers/{id}/portfolio/{itemId})
  deletePortfolioItem: async (freelancerId, itemId) => {
    try {
      const res = await axiosClient.delete(`/freelancers/${freelancerId}/portfolio/${itemId}`);
      return res;
    } catch (error) {
      console.error(`[FREELANCER-SERVICE] deletePortfolioItem(${itemId}) failed:`, error);
      throw error;
    }
  },

  // Upload resume (/api/v1/freelancers/{id}/resume)
  uploadResume: async (freelancerId, file) => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await axiosClient.post(`/freelancers/${freelancerId}/resume`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return res;
    } catch (error) {
      console.error(`[FREELANCER-SERVICE] uploadResume(${freelancerId}) failed:`, error);
      throw error;
    }
  },

  // Delete resume (/api/v1/freelancers/{id}/resume)
  deleteResume: async (freelancerId) => {
    try {
      const res = await axiosClient.delete(`/freelancers/${freelancerId}/resume`);
      return res;
    } catch (error) {
      console.error(`[FREELANCER-SERVICE] deleteResume(${freelancerId}) failed:`, error);
      throw error;
    }
  },

  // Upload certificate (/api/v1/freelancers/{id}/certificates)
  uploadCertificate: async (freelancerId, certificateData) => {
    try {
      const res = await axiosClient.post(`/freelancers/${freelancerId}/certificates`, certificateData);
      return res;
    } catch (error) {
      console.error(`[FREELANCER-SERVICE] uploadCertificate(${freelancerId}) failed:`, error);
      throw error;
    }
  },

  // Get freelancer bids / proposals (/api/v1/bids/freelancer/me)
  getMyBids: async () => {
    try {
      const res = await axiosClient.get('/bids/freelancer/me');
      return res;
    } catch (error) {
      console.error('[FREELANCER-SERVICE] getMyBids failed:', error);
      throw error;
    }
  },

  // Withdraw bid (/api/v1/bids/{bidId})
  withdrawBid: async (bidId) => {
    try {
      const res = await axiosClient.delete(`/bids/${bidId}`);
      return res;
    } catch (error) {
      console.error(`[FREELANCER-SERVICE] withdrawBid(${bidId}) failed:`, error);
      throw error;
    }
  },

  // Get freelancer dashboard metrics (/api/v1/freelancers/{id}/dashboard)
  getDashboard: async (freelancerId) => {
    try {
      const res = await axiosClient.get(`/freelancers/${freelancerId}/dashboard`);
      return res;
    } catch (error) {
      console.error(`[FREELANCER-SERVICE] getDashboard(${freelancerId}) failed:`, error);
      throw error;
    }
  }
};
