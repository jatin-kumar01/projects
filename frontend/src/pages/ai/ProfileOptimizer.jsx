import React, { useState } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Textarea } from '../../components/ui/Textarea.jsx';

export default function ProfileOptimizer() {
  const [bio, setBio] = useState('Passionate software engineer building microservices and React UIs.');
  const [optimizedBio, setOptimizedBio] = useState('');

  const handleOptimize = () => {
    setOptimizedBio('Senior Fullstack & Microservices Architect specializing in Spring Boot, PostgreSQL, and React 19. Proven track record executing 50k+ RPS enterprise web apps.');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-gradient-to-r from-violet-900/40 via-indigo-900/30 to-dark-900 border border-violet-500/20 p-8 rounded-2xl">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-violet-400" /> ✨ AI Profile Optimizer
        </h1>
        <p className="text-xs text-dark-300 mt-1">Optimize your profile headline and summary to rank higher in client search algorithms.</p>
      </div>

      <Card className="p-8 space-y-6">
        <Textarea label="Current Bio / Headline" value={bio} onChange={(e) => setBio(e.target.value)} rows={4} />
        <Button icon={Sparkles} onClick={handleOptimize} className="w-full">Optimize Profile Wording</Button>

        {optimizedBio && (
          <div className="p-4 bg-dark-950/80 rounded-xl border border-dark-800 space-y-2 text-xs">
            <p className="font-bold text-emerald-400 flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> AI Optimized Summary:</p>
            <p className="text-white italic">{optimizedBio}</p>
          </div>
        )}
      </Card>
    </div>
  );
}
