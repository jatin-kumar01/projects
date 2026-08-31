import React, { useState } from 'react';
import { Sparkles, Copy, Check, Send } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { Textarea } from '../../components/ui/Textarea.jsx';
import { aiService } from '../../services/aiService.js';

export default function ProposalGenerator() {
  const [projectTitle, setProjectTitle] = useState('');
  const [skills, setSkills] = useState('React, Spring Boot, PostgreSQL, Docker');
  const [pitch, setPitch] = useState('');
  const [milestones, setMilestones] = useState([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const skillList = skills.split(',').map(s => s.trim());
      const res = await aiService.generateProposalPitch('demo-project-id', skillList, projectTitle);
      const data = res.data || res;
      setPitch(data.pitch || '');
      setMilestones(data.suggestedMilestones || []);
    } catch (err) {
      console.error('Proposal pitch generation failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(pitch);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-900/40 via-violet-900/30 to-dark-900 border border-indigo-500/20 p-8 rounded-2xl shadow-xl backdrop-blur-xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 bg-indigo-500/20 text-indigo-400 rounded-xl border border-indigo-500/30">
            <Sparkles className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-white">✨ AI Proposal Pitch Synthesizer</h1>
        </div>
        <p className="text-sm text-dark-300">Generate high-converting, personalized proposal pitches for job postings powered by AI.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <Card className="p-6 space-y-6">
          <h2 className="text-base font-bold text-white">Job & Profile Inputs</h2>
          <form onSubmit={handleGenerate} className="space-y-4">
            <Input
              label="Project / Job Title"
              placeholder="e.g. Senior Full Stack Engineer for FinTech Platform"
              value={projectTitle}
              onChange={(e) => setProjectTitle(e.target.value)}
              required
            />
            <Textarea
              label="Your Core Skills (Comma Separated)"
              placeholder="e.g. React.js, Spring Boot, PostgreSQL, Docker, Redis"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              rows={3}
              required
            />
            <Button type="submit" isLoading={loading} icon={Sparkles} className="w-full">
              Synthesize Pitch
            </Button>
          </form>
        </Card>

        {/* Output Pitch Card */}
        <Card className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-dark-800">
              <h2 className="text-base font-bold text-white">Generated Pitch Output</h2>
              {pitch && (
                <Button variant="outline" size="sm" onClick={handleCopy} icon={copied ? Check : Copy}>
                  {copied ? 'Copied!' : 'Copy Pitch'}
                </Button>
              )}
            </div>

            {pitch ? (
              <div className="space-y-4">
                <div className="p-4 bg-dark-950/80 rounded-xl border border-dark-800 font-mono text-xs text-dark-200 whitespace-pre-wrap leading-relaxed">
                  {pitch}
                </div>

                {milestones.length > 0 && (
                  <div className="pt-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-dark-400 mb-2">Suggested Milestones</p>
                    <div className="space-y-2">
                      {milestones.map((m, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2.5 bg-dark-800/40 rounded-lg text-xs text-dark-200">
                          <span>{m.title}</span>
                          <span className="font-semibold text-indigo-400">{m.durationDays} Days</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="py-16 text-center text-dark-400 space-y-3">
                <Sparkles className="w-8 h-8 text-indigo-500/40 mx-auto" />
                <p className="text-xs">Fill out job details on the left and click "Synthesize Pitch" to generate an AI proposal.</p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
