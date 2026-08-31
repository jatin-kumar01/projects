import React from 'react';
import { Target, Shield, Users, Award, Rocket, CheckCircle } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Badge } from '../../components/ui/Badge.jsx';

export default function About() {
  return (
    <div className="min-h-screen bg-dark-950 py-16 px-4 max-w-7xl mx-auto space-y-16 text-dark-100">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <Badge variant="primary">ABOUT SKILLBID</Badge>
        <h1 className="text-4xl sm:text-6xl font-black text-white">Reimagining Enterprise Freelance Execution</h1>
        <p className="text-dark-300 text-lg">
          SkillBid is an enterprise AI freelance bidding platform engineered for high-concurrency project matching, automated milestone escrow, and AI proposal synthesis.
        </p>
      </div>

      {/* Pillars */}
      <div className="grid md:grid-cols-3 gap-8">
        <Card className="p-8 space-y-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/20">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">High Precision Matching</h3>
          <p className="text-sm text-dark-300">
            Connecting companies with vetted engineering talent based on real skill metrics, verified experience, and AI skill gap analysis.
          </p>
        </Card>

        <Card className="p-8 space-y-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20">
            <Shield className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">Automated Escrow</h3>
          <p className="text-sm text-dark-300">
            Financial security with locked milestone payments, transparent approval workflows, and instant release upon work verification.
          </p>
        </Card>

        <Card className="p-8 space-y-4">
          <div className="w-12 h-12 rounded-xl bg-violet-500/10 text-violet-400 flex items-center justify-center border border-violet-500/20">
            <Rocket className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">AI-Powered Productivity</h3>
          <p className="text-sm text-dark-300">
            Comprehensive suite of 10 Generative AI tools assisting with proposal synthesis, resume analysis, career roadmaps, and salary estimation.
          </p>
        </Card>
      </div>
    </div>
  );
}
