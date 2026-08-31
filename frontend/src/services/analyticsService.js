import axiosClient from './axiosClient.js';

const USE_MOCK = import.meta.env.VITE_USE_MOCK_DATA === 'true';

// Generate mock analytics data
const generateMockAnalytics = () => ({
  revenue: {
    thisMonth: 45230,
    lastMonth: 38950,
    growth: 16.1
  },
  projects: {
    total: 156,
    active: 24,
    completed: 128,
    cancelled: 4
  },
  users: {
    total: 8420,
    freelancers: 5230,
    clients: 3190,
    newThisMonth: 340
  },
  bids: {
    total: 1243,
    accepted: 156,
    pending: 987,
    rejected: 100
  },
  metrics: {
    avgProjectValue: 2340,
    avgCompletionTime: 14,
    customerSatisfaction: 4.7
  }
});

export const analyticsService = {
  // Get dashboard analytics
  getDashboardAnalytics: async () => {
    if (USE_MOCK) {
      return { success: true, data: generateMockAnalytics() };
    }
    return await axiosClient.get('/analytics/dashboard');
  },

  // Get user analytics
  getUserAnalytics: async (userId) => {
    if (USE_MOCK) {
      return {
        success: true,
        data: {
          userId,
          earnings: 45230,
          projectsCompleted: 24,
          rating: 4.8,
          reviewsCount: 82,
          responseRate: 98,
          onTimeDelivery: 96
        }
      };
    }
    return await axiosClient.get(`/analytics/users/${userId}`);
  },

  // Get revenue analytics
  getRevenueAnalytics: async (period = 'month') => {
    if (USE_MOCK) {
      const data = {
        period,
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        revenue: [12000, 15000, 18000, 23000],
        total: 68000
      };
      return { success: true, data };
    }
    return await axiosClient.get(`/analytics/revenue?period=${period}`);
  },

  // Get project analytics
  getProjectAnalytics: async () => {
    if (USE_MOCK) {
      return {
        success: true,
        data: {
          byCategory: {
            'Web Development': 45,
            'Mobile Development': 32,
            'UI/UX Design': 28,
            'AI & Machine Learning': 18,
            'Cloud & DevOps': 12
          },
          byStatus: {
            open: 24,
            in_progress: 18,
            completed: 128,
            cancelled: 4
          },
          averageValue: 2340,
          totalValue: 365640
        }
      };
    }
    return await axiosClient.get('/analytics/projects');
  },

  // Get user growth
  getUserGrowth: async (period = 'month') => {
    if (USE_MOCK) {
      const data = {
        period,
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        users: [1200, 1450, 1680, 1950],
        total: 1950
      };
      return { success: true, data };
    }
    return await axiosClient.get(`/analytics/user-growth?period=${period}`);
  }
};
