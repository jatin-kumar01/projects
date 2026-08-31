import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext.jsx';
import {
  LayoutDashboard,
  Briefcase,
  PlusCircle,
  MessageSquare,
  Sparkles,
  Wallet,
  Building2,
  Settings as SettingsIcon,
  ChevronRight
} from 'lucide-react';

export default function ClientSidebar() {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  const navItems = [
    { label: 'Dashboard', path: '/client/dashboard', icon: LayoutDashboard },
    { label: 'Post New Job', path: '/client/projects/new', icon: PlusCircle },
    { label: 'My Posted Jobs', path: '/client/manage-projects', icon: Briefcase },
    { label: 'Company Profile', path: '/client/company-profile', icon: Building2 },
    { label: 'Browse Freelancers', path: '/projects', icon: Briefcase },
    { label: 'Chat Messages', path: '/messages', icon: MessageSquare },
    { label: 'Payments & Escrow', path: '/wallet', icon: Wallet },
    { label: 'Settings', path: '/settings', icon: SettingsIcon }
  ];

  const aiTools = [
    { label: 'AI Job Generator', path: '/ai/proposal-generator' },
    { label: 'AI Budget Estimator', path: '/ai/salary-estimator' },
    { label: 'AI Candidate Matcher', path: '/ai/job-recommendation' },
    { label: 'AI Proposal Analyzer', path: '/ai/skill-gap' },
    { label: 'AI Interview Q&A', path: '/ai/interview-prep' },
    { label: 'AI Project Risk Scan', path: '/ai/profile-optimizer' }
  ];

  return (
    <div className="sticky top-24 bg-dark-900/80 backdrop-blur-xl border border-dark-800/80 rounded-2xl p-4 shadow-xl space-y-6 max-h-[calc(100vh-120px)] overflow-y-auto">
      <div className="flex items-center gap-3 p-3 bg-dark-800/50 rounded-xl border border-dark-700/50">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white font-bold shadow-md">
          {user?.name ? user.name.charAt(0).toUpperCase() : 'C'}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-white truncate">{user?.name || user?.email || 'Client'}</p>
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 inline-block uppercase">
            EMPLOYER CLIENT
          </span>
        </div>
      </div>

      <nav className="space-y-1">
        <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-dark-400 mb-2">Employer Menu</p>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/20'
                  : 'text-dark-300 hover:text-white hover:bg-dark-800/60'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-dark-400'}`} />
                <span>{item.label}</span>
              </div>
              {isActive && <ChevronRight className="w-3.5 h-3.5 text-white/70" />}
            </Link>
          );
        })}
      </nav>

      <div className="pt-4 border-t border-dark-800 space-y-2">
        <div className="flex items-center gap-1.5 px-3 text-[11px] font-bold uppercase tracking-wider text-indigo-400">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Client AI Suite</span>
        </div>
        <div className="space-y-0.5">
          {aiTools.map((tool) => {
            const isActive = location.pathname === tool.path;
            return (
              <Link
                key={tool.path}
                to={tool.path}
                className={`block px-3 py-1.5 text-[11px] rounded-lg transition-colors ${
                  isActive ? 'text-indigo-400 font-bold bg-dark-800/80' : 'text-dark-400 hover:text-dark-200 hover:bg-dark-800/40'
                }`}
              >
                • {tool.label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
