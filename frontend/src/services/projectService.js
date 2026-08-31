import axiosClient from './axiosClient.js';

export const projectService = {
  // Search and get all projects
  getProjects: async (filters = {}) => {
    try {
      const params = new URLSearchParams();
      if (filters.category) params.append('category', filters.category);
      if (filters.search || filters.query) params.append('query', filters.search || filters.query);
      if (filters.page !== undefined) params.append('page', filters.page);
      if (filters.size !== undefined) params.append('size', filters.size);

      const res = await axiosClient.get(`/projects?${params.toString()}`);
      return res;
    } catch (error) {
      console.error('[PROJECT-SERVICE] getProjects failed:', error);
      throw error;
    }
  },

  // Get project by ID
  getProject: async (projectId) => {
    try {
      const res = await axiosClient.get(`/projects/${projectId}`);
      return res;
    } catch (error) {
      console.error(`[PROJECT-SERVICE] getProject(${projectId}) failed:`, error);
      throw error;
    }
  },

  // Create new project posting
  createProject: async (projectData) => {
    try {
      const res = await axiosClient.post('/projects', projectData);
      return res;
    } catch (error) {
      console.error('[PROJECT-SERVICE] createProject failed:', error);
      throw error;
    }
  },

  // Update project
  updateProject: async (projectId, projectData) => {
    try {
      const res = await axiosClient.put(`/projects/${projectId}`, projectData);
      return res;
    } catch (error) {
      console.error(`[PROJECT-SERVICE] updateProject(${projectId}) failed:`, error);
      throw error;
    }
  },

  // Delete project
  deleteProject: async (projectId) => {
    try {
      const res = await axiosClient.delete(`/projects/${projectId}`);
      return res;
    } catch (error) {
      console.error(`[PROJECT-SERVICE] deleteProject(${projectId}) failed:`, error);
      throw error;
    }
  },

  // Get bids for project
  getProjectBids: async (projectId) => {
    try {
      const res = await axiosClient.get(`/bids/project/${projectId}`);
      return res;
    } catch (error) {
      console.error(`[PROJECT-SERVICE] getProjectBids(${projectId}) failed:`, error);
      throw error;
    }
  },

  // Submit proposal bid
  submitBid: async (projectId, bidData) => {
    try {
      const res = await axiosClient.post('/bids', { projectId, ...bidData });
      return res;
    } catch (error) {
      console.error('[PROJECT-SERVICE] submitBid failed:', error);
      throw error;
    }
  },

  // Categories & Skills
  getCategories: async () => {
    try {
      const res = await axiosClient.get('/categories');
      return res;
    } catch (error) {
      console.error('[PROJECT-SERVICE] getCategories failed:', error);
      throw error;
    }
  },

  getSkills: async () => {
    try {
      const res = await axiosClient.get('/skills');
      return res;
    } catch (error) {
      console.error('[PROJECT-SERVICE] getSkills failed:', error);
      throw error;
    }
  }
};
