import React from 'react';
import { Sparkles, Briefcase, ArrowRight } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { Link } from 'react-router-dom';

export default function JobRecommendation() {
  const recommendations = [
    { title: 'Senior Full Stack Engineer for FinTech Portal', match: 98, budget: '$1,500 - $3,500', skills: ['React', 'Spring Boot', 'PostgreSQL'] },
    { title: 'Spring Cloud Gateway Integration Audit', match: 94, budget: '$3,000 - $6,000', skills: ['Docker', 'Spring Boot', 'Redis'] }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-gradient-to-r from-indigo-900/40 via-violet-900/30 to-dark-900 border border-indigo-500/20 p-8 rounded-2xl">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-indigo-400" /> ✨ AI Job Recommendation Engine
        </h1>
        <p className="text-xs text-dark-300 mt-1">Smart job recommendations matched against your past bid history and verified skill tags.</p>
      </div>

      <div className="space-y-4">
        {recommendations.map((job, idx) => (
          <Card key={idx} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <h3 className="text-lg font-bold text-white">{job.title}</h3>
                <Badge variant="success">{job.match}% MATCH</Badge>
              </div>
              <p className="text-xs text-dark-300">Budget: {job.budget}</p>
              <div className="flex flex-wrap gap-1.5">
                {job.skills.map((s, i) => (
                  <Badge key={i} variant="primary" size="sm">{s}</Badge>
                ))}
              </div>
            </div>
            <Link to="/ai/proposal-generator"><Button icon={ArrowRight}>Apply with AI Proposal</Button></Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
