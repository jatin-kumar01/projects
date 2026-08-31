import React from 'react';
import { Zap, Brain, Shield, Users, Lock, CheckCircle2, MessageSquare, Wallet } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Badge } from '../../components/ui/Badge.jsx';

export default function Features() {
  const featureList = [
    { title: 'Atomic High-Concurrency Bids', desc: 'Zero over-bidding backed by Redis Lua scripts and PostgreSQL transactional locking.', icon: Zap },
    { title: '✨ AI Proposal Synthesizer', desc: 'Generate customized pitches and milestone breakdowns instantly with GenAI.', icon: Brain },
    { title: 'Milestone Escrow Vault', desc: 'Lock project funds safely and release payments automatically upon milestone approval.', icon: Shield },
    { title: 'Vetted Talent Ecosystem', desc: 'Engineers, architects, and designers rated and reviewed by verified employers.', icon: Users },
    { title: 'Real-Time Chat & Collaboration', desc: 'Instant messaging between hired freelancers and clients with attachments.', icon: MessageSquare },
    { title: '10-Tool AI Career Suite', desc: 'Resume Analyzer, Builder, Skill Gap Analyzer, Interview Prep, and Salary Estimator.', icon: Wallet }
  ];

  return (
    <div className="min-h-screen bg-dark-950 py-16 px-4 max-w-7xl mx-auto space-y-12 text-dark-100">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <Badge variant="primary">ENTERPRISE CAPABILITIES</Badge>
        <h1 className="text-4xl sm:text-5xl font-black text-white">Platform Feature Suite</h1>
        <p className="text-dark-300 text-sm">Everything built for high performance engineering teams and top freelancers.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featureList.map((f, idx) => {
          const Icon = f.icon;
          return (
            <Card key={idx} className="p-6 space-y-3">
              <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl w-fit border border-indigo-500/20">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white">{f.title}</h3>
              <p className="text-xs text-dark-300 leading-relaxed">{f.desc}</p>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
