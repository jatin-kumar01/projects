import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext.jsx';
import {
  LayoutDashboard,
  ShieldAlert,
  Users,
  Briefcase,
  Layers,
  MessageSquare,
  Sparkles,
  Wallet,
  Settings as SettingsIcon,
  ChevronRight
} from 'lucide-react';

export default function AdminSidebar() {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  const navItems = [
    { label: 'Executive Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Executive Control Panel', path: '/admin', icon: ShieldAlert },
    { label: 'User & Company Approval', path: '/admin/users', icon: Users },
    { label: 'Project Moderation', path: '/admin/projects', icon: Briefcase },
    { label: 'Taxonomy & Skills', path: '/admin/categories', icon: Layers },
    { label: 'Disputes & Moderation', path: '/admin/disputes', icon: ShieldAlert },
    { label: 'Chat Messages', path: '/messages', icon: MessageSquare },
    { label: 'Platform Wallet', path: '/wallet', icon: Wallet },
    { label: 'System Settings', path: '/settings', icon: SettingsIcon }
  ];

  const aiTools = [
    { label: 'AI Fraud Detection', path: '/ai/skill-gap' },
    { label: 'AI Content Moderation', path: '/ai/profile-optimizer' },
    { label: 'AI Proposal Bot Filter', path: '/ai/resume-analyzer' },
    { label: 'AI Platform Analytics', path: '/ai/salary-estimator' },
    { label: 'AI Executive Reports', path: '/ai/job-recommendation' }
  ];

  return (
    <div className="sticky top-24 bg-dark-900/80 backdrop-blur-xl border border-dark-800/80 rounded-2xl p-4 shadow-xl space-y-6 max-h-[calc(100vh-120px)] overflow-y-auto">
      <div className="flex items-center gap-3 p-3 bg-dark-800/50 rounded-xl border border-dark-700/50">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-rose-600 to-amber-600 flex items-center justify-center text-white font-bold shadow-md">
          {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-white truncate">{user?.name || user?.email || 'Administrator'}</p>
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 inline-block uppercase">
            SYSTEM ADMIN
          </span>
        </div>
      </div>

      <nav className="space-y-1">
        <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-dark-400 mb-2">Admin Control Menu</p>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-rose-600 to-amber-600 text-white shadow-lg shadow-rose-500/20'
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
        <div className="flex items-center gap-1.5 px-3 text-[11px] font-bold uppercase tracking-wider text-rose-400">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Executive AI Suite</span>
        </div>
        <div className="space-y-0.5">
          {aiTools.map((tool) => {
            const isActive = location.pathname === tool.path;
            return (
              <Link
                key={tool.path}
                to={tool.path}
                className={`block px-3 py-1.5 text-[11px] rounded-lg transition-colors ${
                  isActive ? 'text-rose-400 font-bold bg-dark-800/80' : 'text-dark-400 hover:text-dark-200 hover:bg-dark-800/40'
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
