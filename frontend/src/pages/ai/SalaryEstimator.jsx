import React, { useState } from 'react';
import { Sparkles, DollarSign } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Input } from '../../components/ui/Input.jsx';

export default function SalaryEstimator() {
  const [skills, setSkills] = useState('React, Spring Boot, Microservices');
  const [estimate, setEstimate] = useState(null);

  const handleEstimate = () => {
    setEstimate({ hourlyMin: 65, hourlyMax: 110, projectAvg: 4500 });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-gradient-to-r from-emerald-900/40 via-indigo-900/30 to-dark-900 border border-emerald-500/20 p-8 rounded-2xl">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-emerald-400" /> ✨ AI Salary & Rate Estimator
        </h1>
        <p className="text-xs text-dark-300 mt-1">Calculate market-calibrated hourly rates and project bid estimates powered by AI.</p>
      </div>

      <Card className="p-8 space-y-6">
        <Input label="Your Primary Skill Stack" value={skills} onChange={(e) => setSkills(e.target.value)} />
        <Button icon={Sparkles} onClick={handleEstimate} className="w-full">Calculate Market Rate</Button>

        {estimate && (
          <div className="grid md:grid-cols-2 gap-4 pt-4 border-t border-dark-800 text-center">
            <div className="p-4 bg-dark-950/80 rounded-xl border border-dark-800">
              <p className="text-xs text-dark-400 font-bold uppercase">Estimated Hourly Rate</p>
              <p className="text-3xl font-black text-emerald-400">${estimate.hourlyMin} - ${estimate.hourlyMax}/hr</p>
            </div>
            <div className="p-4 bg-dark-950/80 rounded-xl border border-dark-800">
              <p className="text-xs text-dark-400 font-bold uppercase">Avg Contract Size</p>
              <p className="text-3xl font-black text-indigo-400">${estimate.projectAvg}</p>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
