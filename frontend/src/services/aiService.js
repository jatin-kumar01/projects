import axiosClient from './axiosClient.js';

export const aiService = {
  // AI Proposal Generator (Backend REST Microservice /api/v1/ai/generate-proposal)
  generateProposalPitch: async (projectId, freelancerSkills = [], projectTitle = '') => {
    try {
      const res = await axiosClient.post('/ai/generate-proposal', {
        projectId,
        freelancerSkills,
        projectTitle
      });
      return res;
    } catch (error) {
      console.error('[AI-SERVICE] Proposal generation failed:', error);
      throw error;
    }
  },

  // AI Skill Gap Analysis (Backend REST Microservice /api/v1/ai/skill-gap-analysis)
  analyzeSkillGap: async (freelancerSkills = [], requiredSkills = []) => {
    try {
      const res = await axiosClient.post('/ai/skill-gap-analysis', {
        freelancerSkills,
        requiredSkills
      });
      return res;
    } catch (error) {
      console.error('[AI-SERVICE] Skill gap analysis failed:', error);
      throw error;
    }
  },

  // AI Resume Analyzer
  analyzeResume: async (resumeText) => {
    try {
      const res = await axiosClient.post('/ai/resume-analyzer', { resumeText });
      return res;
    } catch (error) {
      console.error('[AI-SERVICE] Resume analysis failed:', error);
      throw error;
    }
  },

  // AI Career Roadmap
  generateCareerRoadmap: async (targetRole = 'Senior Full Stack Engineer') => {
    try {
      const res = await axiosClient.post('/ai/career-roadmap', { targetRole });
      return res;
    } catch (error) {
      console.error('[AI-SERVICE] Career roadmap generation failed:', error);
      throw error;
    }
  }
};
