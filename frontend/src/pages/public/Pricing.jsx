import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { Link } from 'react-router-dom';

export default function Pricing() {
  return (
    <div className="min-h-screen bg-dark-950 py-16 px-4 max-w-7xl mx-auto space-y-12 text-dark-100">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <Badge variant="primary">TRANSPARENT PRICING</Badge>
        <h1 className="text-4xl sm:text-5xl font-black text-white">Simple, Fair Plans</h1>
        <p className="text-dark-300 text-sm">Transparent platform fees for freelancers and employers.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Freelancer Plan */}
        <Card className="p-8 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Freelancer Starter</h3>
            <div className="text-4xl font-black text-white">0% <span className="text-xs text-dark-400 font-normal">subscription fee</span></div>
            <p className="text-xs text-dark-300">5% commission on successfully completed project milestones.</p>
            <div className="space-y-2 text-xs text-dark-200 pt-4 border-t border-dark-800">
              <div className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Unlimited Bid Submissions</div>
              <div className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Full Access to 10 AI Tools</div>
              <div className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Instant Escrow Payouts</div>
            </div>
          </div>
          <Link to="/register"><Button className="w-full">Sign Up as Freelancer</Button></Link>
        </Card>

        {/* Client Plan */}
        <Card className="p-8 space-y-6 flex flex-col justify-between border-indigo-500/50 shadow-indigo-500/10">
          <div className="space-y-4">
            <Badge variant="primary">MOST POPULAR</Badge>
            <h3 className="text-xl font-bold text-white">Employer Standard</h3>
            <div className="text-4xl font-black text-white">Free <span className="text-xs text-dark-400 font-normal">posting</span></div>
            <p className="text-xs text-dark-300">3% transaction processing fee on escrow funding.</p>
            <div className="space-y-2 text-xs text-dark-200 pt-4 border-t border-dark-800">
              <div className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-400" /> Post Unlimited Jobs</div>
              <div className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-400" /> AI Candidate Matching</div>
              <div className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-400" /> Dedicated Account Manager</div>
            </div>
          </div>
          <Link to="/register"><Button className="w-full" icon={Sparkles}>Post a Job Free</Button></Link>
        </Card>

        {/* Enterprise Plan */}
        <Card className="p-8 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Enterprise Corporate</h3>
            <div className="text-4xl font-black text-white">Custom <span className="text-xs text-dark-400 font-normal">volume rates</span></div>
            <p className="text-xs text-dark-300">Custom MSA & SLA contracts for large engineering orgs.</p>
            <div className="space-y-2 text-xs text-dark-200 pt-4 border-t border-dark-800">
              <div className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Custom API & SSO Integration</div>
              <div className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Priority Support & Dispute Resolution</div>
            </div>
          </div>
          <Link to="/register"><Button variant="outline" className="w-full">Contact Enterprise</Button></Link>
        </Card>
      </div>
    </div>
  );
}
