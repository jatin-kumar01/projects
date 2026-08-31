import React, { useState } from 'react';
import { Sparkles, Eye, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Input } from '../../components/ui/Input.jsx';

export default function PortfolioReviewer() {
  const [url, setUrl] = useState('https://github.com/alexmorgan-dev');
  const [reviewed, setReviewed] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-gradient-to-r from-indigo-900/40 to-dark-900 border border-indigo-500/20 p-8 rounded-2xl">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-indigo-400" /> ✨ AI Portfolio Reviewer
        </h1>
        <p className="text-xs text-dark-300 mt-1">Get automated AI code reviews and UX presentation tips for your project portfolio.</p>
      </div>

      <Card className="p-8 space-y-6">
        <Input label="Portfolio / GitHub Repository Link" value={url} onChange={(e) => setUrl(e.target.value)} />
        <Button icon={Sparkles} onClick={() => setReviewed(true)} className="w-full">Review Portfolio</Button>
        {reviewed && (
          <div className="p-4 bg-dark-950/80 rounded-xl border border-dark-800 space-y-2 text-xs text-emerald-400">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <p className="font-bold text-white">Portfolio Rating: 9.4 / 10</p>
            <p className="text-dark-300">Strong clean architecture, good documentation, and live demo deployment URLs.</p>
          </div>
        )}
      </Card>
    </div>
  );
}
