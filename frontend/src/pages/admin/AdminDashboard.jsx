import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldAlert,
  Users,
  Building2,
  Briefcase,
  CheckCircle2,
  DollarSign,
  AlertTriangle,
  UserCheck,
  Server,
  Database,
  Globe,
  Activity,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { WelcomeBanner } from '../../components/common/WelcomeBanner.jsx';
import { StatsCards } from '../../components/common/StatsCards.jsx';
import { QuickActions } from '../../components/common/QuickActions.jsx';
import { ActivityFeed } from '../../components/common/ActivityFeed.jsx';
import { adminService } from '../../services/adminService.js';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  useEffect(() => {
    async function loadAdminMetrics() {
      try {
        const statsRes = await adminService.getPlatformStats();
        setStats(statsRes.data || statsRes);
      } catch (err) {
        console.error('Failed to load admin stats:', err);
      }
    }
    loadAdminMetrics();
  }, []);

  const adminStats = [
    { label: 'Total Users', value: stats?.totalUsers || '1,248', change: '+12% this week', color: 'from-indigo-600/20 to-indigo-700/10 border-indigo-500/30 text-indigo-400', icon: Users },
    { label: 'Active Freelancers', value: '840', change: 'Verified Talent', color: 'from-sky-600/20 to-sky-700/10 border-sky-500/30 text-sky-400', icon: Users },
    { label: 'Active Companies', value: '408', change: 'Corporate Accounts', color: 'from-violet-600/20 to-violet-700/10 border-violet-500/30 text-violet-400', icon: Building2 },
    { label: 'Projects Posted', value: '342', change: 'Platform Volume', color: 'from-amber-600/20 to-amber-700/10 border-amber-500/30 text-amber-400', icon: Briefcase },
    { label: 'Projects Completed', value: '298', change: '87% Completion', color: 'from-emerald-600/20 to-emerald-700/10 border-emerald-500/30 text-emerald-400', icon: CheckCircle2 },
    { label: 'Platform Revenue', value: '$148,500', change: '5% Platform Fee', color: 'from-emerald-600/20 to-emerald-700/10 border-emerald-500/30 text-emerald-400', icon: DollarSign },
    { label: 'Open Disputes', value: '2', change: 'Requires Action', color: 'from-rose-600/20 to-rose-700/10 border-rose-500/30 text-rose-400', icon: AlertTriangle },
    { label: 'Pending Approvals', value: '4', change: 'Company Reviews', color: 'from-amber-600/20 to-amber-700/10 border-amber-500/30 text-amber-400', icon: UserCheck }
  ];

  const quickActions = [
    { label: 'Approve Companies', path: '/admin/users' },
    { label: 'Review Projects', path: '/admin/projects' },
    { label: 'Manage Users', path: '/admin/users' },
    { label: 'Open Reports', path: '/admin/disputes' },
    { label: 'Platform Analytics', path: '/admin' }
  ];

  const activityItems = [
    { title: 'New company registration submitted by TechCorp Global', time: '10 mins ago', icon: Building2 },
    { title: 'New freelancer registration: Alex Morgan (Verified)', time: '25 mins ago', icon: Users },
    { title: 'Job posting flagged for moderation: Project #204', time: '1 hour ago', icon: ShieldAlert },
    { title: 'Dispute filed on Milestone Escrow #912', time: '3 hours ago', icon: AlertTriangle },
    { title: 'Escrow payout $2,400 released to freelancer', time: '5 hours ago', icon: DollarSign }
  ];

  const adminAiTools = [
    { label: 'AI Fraud Detection', path: '/ai/skill-gap', desc: 'Detect duplicate accounts & fake bids' },
    { label: 'AI Content Moderation', path: '/ai/profile-optimizer', desc: 'Scan job posts for policy compliance' },
    { label: 'AI Spam Detection', path: '/ai/resume-analyzer', desc: 'Filter automated proposal bot spam' },
    { label: 'AI Analytics & Forecasting', path: '/ai/salary-estimator', desc: 'Platform volume & transaction growth' },
    { label: 'AI Trend Prediction', path: '/ai/career-roadmap', desc: 'Predict high demand skill tags' },
    { label: 'AI Executive Reports', path: '/ai/job-recommendation', desc: 'Synthesize monthly platform audits' }
  ];

  return (
    <div className="space-y-8">
      <WelcomeBanner
        title="Welcome Administrator"
        subtitle={`Executive Control Panel • ${currentDate}`}
        badgeText="SYSTEM OPERATIONAL"
        actionText="Review Registrations"
        actionLink="/admin/users"
        actionIcon={UserCheck}
        avatarIcon={ShieldAlert}
      />

      <StatsCards stats={adminStats} columns="lg:grid-cols-4" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <QuickActions actions={quickActions} />
          <ActivityFeed items={activityItems} viewAllPath="/admin/users" />

          {/* Pending Company Approval Requests */}
          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-dark-800 pb-3">
              <h2 className="text-lg font-bold text-white">Pending Employer Registrations</h2>
              <Link to="/admin/users" className="text-xs font-semibold text-indigo-400 hover:underline flex items-center gap-1">
                View All Pending <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-dark-800 bg-dark-950/60 text-[11px] font-bold uppercase tracking-wider text-dark-400">
                    <th className="py-3 px-4">Company Name</th>
                    <th className="py-3 px-4">Corporate Email</th>
                    <th className="py-3 px-4">Tax ID Status</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-800/60 text-xs">
                  {[
                    { name: 'TechCorp Global Ltd.', email: 'client1@skillbid.com', taxId: 'VERIFIED' },
                    { name: 'CloudScale Enterprises', email: 'contact@cloudscale.com', taxId: 'PENDING' }
                  ].map((comp, idx) => (
                    <tr key={idx} className="hover:bg-dark-800/40">
                      <td className="py-3 px-4 font-bold text-white">{comp.name}</td>
                      <td className="py-3 px-4 text-dark-300">{comp.email}</td>
                      <td className="py-3 px-4">
                        <Badge variant={comp.taxId === 'VERIFIED' ? 'success' : 'warning'}>{comp.taxId}</Badge>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <Link to="/admin/users">
                          <Button size="sm" variant="primary" icon={UserCheck}>Review Account</Button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        <div className="space-y-8">
          {/* Platform System Health Card */}
          <Card className="p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-dark-800 pb-3">
              <div className="flex items-center gap-2">
                <Server className="w-5 h-5 text-emerald-400" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Platform Health</h3>
              </div>
              <Badge variant="success" size="sm">ONLINE</Badge>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center p-2.5 bg-dark-950/60 rounded-xl border border-dark-800">
                <span className="text-dark-300 flex items-center gap-2"><Database className="w-4 h-4 text-indigo-400" /> Database</span>
                <span className="text-emerald-400 font-bold">CONNECTED</span>
              </div>
              <div className="flex justify-between items-center p-2.5 bg-dark-950/60 rounded-xl border border-dark-800">
                <span className="text-dark-300 flex items-center gap-2"><Globe className="w-4 h-4 text-indigo-400" /> Gateway</span>
                <span className="text-emerald-400 font-bold">ONLINE</span>
              </div>
              <div className="flex justify-between items-center p-2.5 bg-dark-950/60 rounded-xl border border-dark-800">
                <span className="text-dark-300 flex items-center gap-2"><Activity className="w-4 h-4 text-violet-400" /> Microservices</span>
                <span className="text-emerald-400 font-bold">7 / 7 ONLINE</span>
              </div>
            </div>
          </Card>

          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-2 border-b border-dark-800 pb-3">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Executive AI Tools</h3>
            </div>
            <div className="space-y-2">
              {adminAiTools.map((tool, idx) => (
                <Link key={idx} to={tool.path} className="p-3 bg-dark-950/60 rounded-xl border border-dark-800/80 block hover:border-indigo-500/40 transition-colors group">
                  <p className="text-xs font-bold text-white group-hover:text-indigo-400 flex items-center justify-between">
                    <span>{tool.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-dark-400 group-hover:text-indigo-400" />
                  </p>
                  <p className="text-[11px] text-dark-400 mt-0.5">{tool.desc}</p>
                </Link>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
