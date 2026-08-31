import React, { useState } from 'react';
import { Sparkles, MapPin, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Input } from '../../components/ui/Input.jsx';

export default function CareerRoadmap() {
  const [role, setRole] = useState('Senior Full Stack Architect');
  const [roadmap, setRoadmap] = useState(null);

  const handleGenerate = () => {
    setRoadmap([
      { phase: 'Month 1-2', goal: 'Master High-Concurrency Distributed Systems & Event Streaming', done: true },
      { phase: 'Month 3-4', goal: 'Obtain AWS Certified Solutions Architect Certification', done: false },
      { phase: 'Month 5-6', goal: 'Scale Freelance Enterprise Hourly Rate to $95+/hr', done: false }
    ]);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-gradient-to-r from-violet-900/40 via-indigo-900/30 to-dark-900 border border-violet-500/20 p-8 rounded-2xl">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-violet-400" /> ✨ AI Career Roadmap Planner
        </h1>
        <p className="text-xs text-dark-300 mt-1">Generate a step-by-step career progression roadmap customized for your target technical role.</p>
      </div>

      <Card className="p-8 space-y-6">
        <Input label="Target Goal Role" value={role} onChange={(e) => setRole(e.target.value)} />
        <Button icon={Sparkles} onClick={handleGenerate} className="w-full">Generate AI Career Roadmap</Button>

        {roadmap && (
          <div className="space-y-3 pt-4 border-t border-dark-800">
            {roadmap.map((step, idx) => (
              <div key={idx} className="p-4 bg-dark-950/80 rounded-xl border border-dark-800 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-indigo-400">{step.phase}</span>
                  <p className="text-white font-medium">{step.goal}</p>
                </div>
                {step.done ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <span className="text-amber-400 font-semibold">IN PROGRESS</span>}
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
