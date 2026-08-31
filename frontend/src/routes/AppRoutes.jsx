import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute.jsx';
import DashboardLayout from '../layouts/DashboardLayout.jsx';
import MainLayout from '../layouts/MainLayout.jsx';
import { AuthContext } from '../context/AuthContext.jsx';

// Public Pages
import Home from '../pages/public/Home.jsx';
import About from '../pages/public/About.jsx';
import Features from '../pages/public/Features.jsx';
import Pricing from '../pages/public/Pricing.jsx';
import FAQ from '../pages/public/FAQ.jsx';
import Contact from '../pages/public/Contact.jsx';
import Privacy from '../pages/public/Privacy.jsx';
import Terms from '../pages/public/Terms.jsx';
import Login from '../pages/public/Login.jsx';
import Register from '../pages/public/Register.jsx';
import ForgotPassword from '../pages/public/ForgotPassword.jsx';
import ResetPassword from '../pages/public/ResetPassword.jsx';
import Unauthorized from '../pages/public/Unauthorized.jsx';

// Freelancer Pages
import FreelancerDashboard from '../pages/freelancer/FreelancerDashboard.jsx';
import FreelancerProfile from '../pages/freelancer/FreelancerProfile.jsx';
import BrowseProjects from '../pages/freelancer/BrowseProjects.jsx';
import ProjectDetails from '../pages/freelancer/ProjectDetails.jsx';
import MyBids from '../pages/freelancer/MyBids.jsx';
import EarningsAndWallet from '../pages/freelancer/EarningsAndWallet.jsx';

// Client Pages
import ClientDashboard from '../pages/client/ClientDashboard.jsx';
import CompanyProfile from '../pages/client/CompanyProfile.jsx';
import ManageProjects from '../pages/client/ManageProjects.jsx';
import ProjectBids from '../pages/client/ProjectBids.jsx';
import ClientProjectProgress from '../pages/client/ClientProjectProgress.jsx';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard.jsx';
import UserManagement from '../pages/admin/UserManagement.jsx';
import ProjectModeration from '../pages/admin/ProjectModeration.jsx';
import CategorySkillManagement from '../pages/admin/CategorySkillManagement.jsx';
import DisputesAndModeration from '../pages/admin/DisputesAndModeration.jsx';

// Chat & Payments
import Chat from '../pages/chat/Chat.jsx';
import WalletAndPayments from '../pages/payments/WalletAndPayments.jsx';

// AI Suite
import ProposalGenerator from '../pages/ai/ProposalGenerator.jsx';
import SkillGapAnalyzer from '../pages/ai/SkillGapAnalyzer.jsx';
import ResumeAnalyzer from '../pages/ai/ResumeAnalyzer.jsx';
import ResumeBuilder from '../pages/ai/ResumeBuilder.jsx';
import PortfolioReviewer from '../pages/ai/PortfolioReviewer.jsx';
import CareerRoadmap from '../pages/ai/CareerRoadmap.jsx';
import InterviewPrep from '../pages/ai/InterviewPrep.jsx';
import SalaryEstimator from '../pages/ai/SalaryEstimator.jsx';
import ProfileOptimizer from '../pages/ai/ProfileOptimizer.jsx';
import JobRecommendation from '../pages/ai/JobRecommendation.jsx';

// Settings
import Notifications from '../pages/settings/Notifications.jsx';
import Settings from '../pages/settings/Settings.jsx';

function ProfileRedirect() {
  const { role } = useContext(AuthContext);
  if (role === 'ROLE_CLIENT') return <Navigate to="/client/company-profile" replace />;
  if (role === 'ROLE_ADMIN') return <Navigate to="/admin" replace />;
  return <Navigate to="/freelancer/profile" replace />;
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
      </Route>

      {/* Base Authenticated Dashboard Layout Wrapper */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          
          {/* 1. FREELANCER ONLY ROUTES */}
          <Route element={<ProtectedRoute allowedRoles={['ROLE_FREELANCER']} />}>
            <Route path="/freelancer/dashboard" element={<FreelancerDashboard />} />
            <Route path="/freelancer/profile" element={<FreelancerProfile />} />
            <Route path="/my-bids" element={<MyBids />} />
            <Route path="/earnings" element={<EarningsAndWallet />} />
          </Route>

          {/* 2. CLIENT ONLY ROUTES */}
          <Route element={<ProtectedRoute allowedRoles={['ROLE_CLIENT']} />}>
            <Route path="/client/dashboard" element={<ClientDashboard />} />
            <Route path="/client/company-profile" element={<CompanyProfile />} />
            <Route path="/client/projects/new" element={<ManageProjects />} />
            <Route path="/client/manage-projects" element={<ManageProjects />} />
            <Route path="/client/projects/:id/bids" element={<ProjectBids />} />
            <Route path="/client/projects/:id/progress" element={<ClientProjectProgress />} />
          </Route>

          {/* 3. ADMIN ONLY ROUTES */}
          <Route element={<ProtectedRoute allowedRoles={['ROLE_ADMIN']} />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<UserManagement />} />
            <Route path="/admin/projects" element={<ProjectModeration />} />
            <Route path="/admin/categories" element={<CategorySkillManagement />} />
            <Route path="/admin/disputes" element={<DisputesAndModeration />} />
          </Route>

          {/* 4. SHARED AUTHENTICATED ROUTES */}
          <Route path="/profile" element={<ProfileRedirect />} />
          <Route path="/projects" element={<BrowseProjects />} />
          <Route path="/projects/:id" element={<ProjectDetails />} />
          <Route path="/messages" element={<Chat />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/wallet" element={<WalletAndPayments />} />
          <Route path="/payments" element={<WalletAndPayments />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/settings" element={<Settings />} />

          {/* 5. AI SUITE (SHARED) */}
          <Route path="/ai/proposal-generator" element={<ProposalGenerator />} />
          <Route path="/ai/skill-gap" element={<SkillGapAnalyzer />} />
          <Route path="/ai/resume-analyzer" element={<ResumeAnalyzer />} />
          <Route path="/ai/resume-builder" element={<ResumeBuilder />} />
          <Route path="/ai/portfolio-reviewer" element={<PortfolioReviewer />} />
          <Route path="/ai/career-roadmap" element={<CareerRoadmap />} />
          <Route path="/ai/interview-prep" element={<InterviewPrep />} />
          <Route path="/ai/salary-estimator" element={<SalaryEstimator />} />
          <Route path="/ai/profile-optimizer" element={<ProfileOptimizer />} />
          <Route path="/ai/job-recommendation" element={<JobRecommendation />} />

        </Route>
      </Route>

      {/* Fallback Route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
