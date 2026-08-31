import React, { useState } from 'react';
import { Sparkles, CheckCircle2, AlertTriangle, Target } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Textarea } from '../../components/ui/Textarea.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { aiService } from '../../services/aiService.js';

export default function SkillGapAnalyzer() {
  const [yourSkills, setYourSkills] = useState('React, JavaScript, Tailwind CSS, Node.js');
  const [requiredSkills, setRequiredSkills] = useState('React, Spring Boot, PostgreSQL, Docker, Redis');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const mySkillsList = yourSkills.split(',').map(s => s.trim());
      const reqSkillsList = requiredSkills.split(',').map(s => s.trim());
      const res = await aiService.analyzeSkillGap(mySkillsList, reqSkillsList);
      setAnalysis(res.data || res);
    } catch (err) {
      console.error('Skill gap analysis failed:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-violet-900/40 via-indigo-900/30 to-dark-900 border border-violet-500/20 p-8 rounded-2xl shadow-xl backdrop-blur-xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 bg-violet-500/20 text-violet-400 rounded-xl border border-violet-500/30">
            <Target className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-white">✨ AI Skill Gap Analyzer</h1>
        </div>
        <p className="text-sm text-dark-300">Compare your profile skill stack against job requirements to calculate your match score and identify missing skills.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form Input */}
        <Card className="p-6 space-y-6">
          <h2 className="text-base font-bold text-white">Skill Comparison Input</h2>
          <form onSubmit={handleAnalyze} className="space-y-4">
            <Textarea
              label="Your Profile Skills"
              value={yourSkills}
              onChange={(e) => setYourSkills(e.target.value)}
              rows={3}
              required
            />
            <Textarea
              label="Job Required Skills"
              value={requiredSkills}
              onChange={(e) => setRequiredSkills(e.target.value)}
              rows={3}
              required
            />
            <Button type="submit" isLoading={loading} icon={Sparkles} className="w-full">
              Calculate Skill Match
            </Button>
          </form>
        </Card>

        {/* Results Display */}
        <Card className="p-6">
          <h2 className="text-base font-bold text-white mb-4 pb-3 border-b border-dark-800">Match Report</h2>
          {analysis ? (
            <div className="space-y-6">
              {/* Score Indicator */}
              <div className="text-center p-6 bg-dark-950/80 rounded-2xl border border-dark-800 space-y-2">
                <p className="text-xs text-dark-400 font-semibold uppercase tracking-wider">Overall Match Score</p>
                <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-indigo-400">
                  {analysis.matchScorePercentage || 85}%
                </div>
                <p className="text-xs text-emerald-400 font-medium">{analysis.recommendation}</p>
              </div>

              {/* Matched Skills */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Matched Skills ({analysis.matchedSkills?.length || 0})
                </p>
                <div className="flex flex-wrap gap-2">
                  {analysis.matchedSkills?.map((skill, idx) => (
                    <Badge key={idx} variant="success">{skill}</Badge>
                  ))}
                </div>
              </div>

              {/* Missing Skills */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" /> Recommended Learning ({analysis.missingSkills?.length || 0})
                </p>
                <div className="flex flex-wrap gap-2">
                  {analysis.missingSkills?.map((skill, idx) => (
                    <Badge key={idx} variant="warning">{skill}</Badge>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="py-16 text-center text-dark-400 space-y-3">
              <Target className="w-8 h-8 text-violet-500/40 mx-auto" />
              <p className="text-xs">Enter your skills and target job requirements to generate a real-time AI skill gap analysis.</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
