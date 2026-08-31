import React, { useContext } from 'react';
import { TrendingUp, Briefcase, Star, Eye, Clock, ArrowUpRight } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { WelcomeBanner } from '../../components/common/WelcomeBanner.jsx';
import { StatsCards } from '../../components/common/StatsCards.jsx';
import { QuickActions } from '../../components/common/QuickActions.jsx';
import { ActivityFeed } from '../../components/common/ActivityFeed.jsx';
import { ProfileStrengthWidget } from '../../components/common/RightPanelWidget.jsx';

export default function FreelancerDashboard() {
  const { user } = useContext(AuthContext);

  const freelancerStats = [
    { label: 'Total Earned', value: '$24,850', change: '+18% this month', color: 'from-emerald-600/20 to-emerald-700/10 border-emerald-500/30 text-emerald-400', icon: TrendingUp },
    { label: 'Projects Completed', value: '14', change: '100% On Time', color: 'from-indigo-600/20 to-indigo-700/10 border-indigo-500/30 text-indigo-400', icon: Briefcase },
    { label: 'Average Rating', value: '4.95 / 5.0', change: '28 Reviews', color: 'from-amber-600/20 to-amber-700/10 border-amber-500/30 text-amber-400', icon: Star },
    { label: 'Profile Views', value: '342', change: 'Top 5% Profile Visibility', color: 'from-violet-600/20 to-violet-700/10 border-violet-500/30 text-violet-400', icon: Eye }
  ];

  const quickActions = [
    { label: 'Browse Jobs', path: '/projects' },
    { label: 'My Bids', path: '/my-bids' },
    { label: 'Portfolio', path: '/profile' },
    { label: 'Messages', path: '/messages' }
  ];

  const activityItems = [
    { title: 'New project match found for Spring Boot & React', time: '2 hours ago', icon: Briefcase },
    { title: 'Your proposal was viewed by FinTech Client #402', time: '4 hours ago', icon: Eye },
    { title: 'Milestone payment $4,500 deposited into Escrow', time: '1 day ago', icon: TrendingUp },
    { title: 'Profile strength score increased to 85%', time: '2 days ago', icon: Star }
  ];

  const profileChecklist = [
    { text: 'Portfolio Uploaded', done: true },
    { text: 'Core Skill Tags Verified', done: true },
    { text: 'Resume Upload (Optional)', done: false },
    { text: 'Certifications Verified', done: false }
  ];

  return (
    <div className="space-y-8">
      <WelcomeBanner
        title={`Welcome back, ${user?.name || user?.email?.split('@')[0] || 'Freelancer'}`}
        subtitle="Here is your real-time performance summary and active bids."
        actionText="Find New Opportunities"
        actionLink="/projects"
        actionIcon={ArrowUpRight}
      />

      <StatsCards stats={freelancerStats} columns="lg:grid-cols-4" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <QuickActions actions={quickActions} />
          <ActivityFeed items={activityItems} viewAllPath="/projects" />
        </div>

        <div className="space-y-8">
          <ProfileStrengthWidget
            title="Profile Strength"
            progress={75}
            items={profileChecklist}
            buttonText="Complete Profile"
            buttonPath="/profile"
          />

          <Card className="p-6 space-y-3">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-indigo-400" />
              <span className="text-sm font-bold text-white">Average Response Time</span>
            </div>
            <h3 className="text-2xl font-black text-white">&lt; 1.5 Hours</h3>
            <p className="text-xs text-dark-400">You are in the top 5% fastest responders on SkillBid.</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
