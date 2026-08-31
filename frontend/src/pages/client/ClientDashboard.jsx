import React, { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Users,
  DollarSign,
  PlusCircle,
  Clock,
  Star,
  CheckCircle2,
  Building2,
  MessageSquare,
  Sparkles,
  ArrowUpRight,
  FileCheck
} from 'lucide-react';
import { AuthContext } from '../../context/AuthContext.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { WelcomeBanner } from '../../components/common/WelcomeBanner.jsx';
import { StatsCards } from '../../components/common/StatsCards.jsx';
import { QuickActions } from '../../components/common/QuickActions.jsx';
import { ActivityFeed } from '../../components/common/ActivityFeed.jsx';
import { ProfileStrengthWidget } from '../../components/common/RightPanelWidget.jsx';
import { projectService } from '../../services/projectService.js';
import { adminService } from '../../services/adminService.js';

export default function ClientDashboard() {
  const { user } = useContext(AuthContext);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const companyName = user?.companyName || user?.name || user?.email?.split('@')[0] || 'TechCorp Global';

  useEffect(() => {
    async function loadClientDashboardData() {
      try {
        const projectRes = await projectService.getProjects();
        setProjects(projectRes.data?.content || projectRes.data || []);
      } catch (err) {
        console.error('Failed to load client metrics:', err);
      } finally {
        setLoading(false);
      }
    }
    loadClientDashboardData();
  }, []);

  const clientStats = [
    { label: 'Projects Posted', value: projects.length || '8', change: '2 Active Listings', color: 'from-indigo-600/20 to-indigo-700/10 border-indigo-500/30 text-indigo-400', icon: Briefcase },
    { label: 'Projects In Progress', value: '3', change: 'On Schedule', color: 'from-amber-600/20 to-amber-700/10 border-amber-500/30 text-amber-400', icon: Clock },
    { label: 'Completed Projects', value: '5', change: '100% Success Rate', color: 'from-emerald-600/20 to-emerald-700/10 border-emerald-500/30 text-emerald-400', icon: CheckCircle2 },
    { label: 'Total Spending', value: '$48,900', change: 'Escrow Protected', color: 'from-violet-600/20 to-violet-700/10 border-violet-500/30 text-violet-400', icon: DollarSign },
    { label: 'Freelancers Hired', value: '12', change: 'Top 5% Talent Pool', color: 'from-sky-600/20 to-sky-700/10 border-sky-500/30 text-sky-400', icon: Users },
    { label: 'Average Rating Given', value: '4.9 / 5.0', change: '28 Reviews Posted', color: 'from-rose-600/20 to-rose-700/10 border-rose-500/30 text-rose-400', icon: Star }
  ];

  const quickActions = [
    { label: 'Post Project', path: '/client/projects/new' },
    { label: 'Browse Freelancers', path: '/projects' },
    { label: 'Manage Projects', path: '/client/manage-projects' },
    { label: 'Messages', path: '/messages' },
    { label: 'Payments', path: '/wallet' }
  ];

  const activityItems = [
    { title: 'New proposal received from Alex Morgan ($2,400 bid)', time: '30 mins ago', icon: FileCheck },
    { title: 'Milestone deliverable submitted for React 19 Dashboard', time: '2 hours ago', icon: Briefcase },
    { title: 'Message received from Sarah Jenkins regarding API scope', time: '4 hours ago', icon: MessageSquare },
    { title: 'Escrow payment $4,500 successfully funded in Vault', time: '1 day ago', icon: DollarSign }
  ];

  const companyChecklist = [
    { text: 'Business Information Verified', done: true },
    { text: 'Corporate Tax ID Validated', done: true },
    { text: 'Bank Escrow Payment Method Connected', done: true },
    { text: 'Team Members Added (Optional)', done: false }
  ];

  const clientAiTools = [
    { label: 'AI Project Description Generator', path: '/ai/proposal-generator', desc: 'Synthesize detailed job requirements' },
    { label: 'AI Budget Estimator', path: '/ai/salary-estimator', desc: 'Calculate market-calibrated project rates' },
    { label: 'AI Freelancer Matcher', path: '/ai/job-recommendation', desc: 'Match top candidates to job scope' },
    { label: 'AI Proposal Analyzer', path: '/ai/skill-gap', desc: 'Compare candidate proposal skill gaps' },
    { label: 'AI Hiring Assistant', path: '/ai/interview-prep', desc: 'Generate role-specific interview Q&As' },
    { label: 'AI Project Risk Analyzer', path: '/ai/profile-optimizer', desc: 'Evaluate project milestone risk factors' }
  ];

  return (
    <div className="space-y-8">
      <WelcomeBanner
        title={`Welcome back, ${companyName}`}
        subtitle="Here is your employer campaign summary, active job postings, and received candidate proposals."
        badgeText="VERIFIED COMPANY"
        actionText="Post New Job"
        actionLink="/client/projects/new"
        actionIcon={PlusCircle}
        avatarIcon={Building2}
      />

      <StatsCards stats={clientStats} columns="lg:grid-cols-3" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <QuickActions actions={quickActions} />
          <ActivityFeed items={activityItems} viewAllPath="/client/manage-projects" />

          {/* Active Job Table */}
          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-dark-800 pb-3">
              <h2 className="text-lg font-bold text-white">Your Active Job Postings</h2>
              <Link to="/client/manage-projects" className="text-xs font-semibold text-indigo-400 hover:underline flex items-center gap-1">
                Manage All <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-dark-800 bg-dark-950/60 text-[11px] font-bold uppercase tracking-wider text-dark-400">
                    <th className="py-3 px-4">Project Title</th>
                    <th className="py-3 px-4">Budget Range</th>
                    <th className="py-3 px-4">Proposals</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-800/60 text-xs">
                  {projects.slice(0, 4).map((project) => (
                    <tr key={project.id} className="hover:bg-dark-800/40">
                      <td className="py-3 px-4 font-bold text-white">{project.title}</td>
                      <td className="py-3 px-4 text-emerald-400 font-bold">${project.budgetMin} - ${project.budgetMax}</td>
                      <td className="py-3 px-4 text-indigo-400 font-semibold">{project.bidsCount || 5} Received</td>
                      <td className="py-3 px-4 text-right">
                        <Link to={`/client/projects/${project.id}/bids`}>
                          <Button size="sm" variant="outline">Review Bids</Button>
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
          <ProfileStrengthWidget
            title="Company Profile Strength"
            progress={85}
            items={companyChecklist}
            buttonText="Complete Company Profile"
            buttonPath="/client/company-profile"
          />

          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-2 border-b border-dark-800 pb-3">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Client AI Assistants</h3>
            </div>
            <div className="space-y-2">
              {clientAiTools.map((tool, idx) => (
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
