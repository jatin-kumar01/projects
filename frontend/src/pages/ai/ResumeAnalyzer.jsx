import React, { useState } from 'react';
import { Sparkles, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Textarea } from '../../components/ui/Textarea.jsx';
import { aiService } from '../../services/aiService.js';

export default function ResumeAnalyzer() {
  const [resumeText, setResumeText] = useState('Alex Morgan - Senior Full Stack Engineer with 6+ years experience building React 19 and Spring Boot microservices...');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await aiService.analyzeResume(resumeText);
      setResult(res.data || res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-gradient-to-r from-indigo-900/40 via-violet-900/30 to-dark-900 border border-indigo-500/20 p-8 rounded-2xl">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-indigo-400" /> ✨ AI Resume Analyzer
        </h1>
        <p className="text-xs text-dark-300 mt-1">Audit your resume for keyword density, impact metrics, and client ATS matching score.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card className="p-6 space-y-4">
          <form onSubmit={handleAnalyze} className="space-y-4">
            <Textarea label="Paste Resume Content" value={resumeText} onChange={(e) => setResumeText(e.target.value)} rows={8} required />
            <Button type="submit" isLoading={loading} icon={Sparkles} className="w-full">Analyze Resume Score</Button>
          </form>
        </Card>

        <Card className="p-6 space-y-4">
          <h2 className="text-base font-bold text-white border-b border-dark-800 pb-3">ATS Audit Report</h2>
          {result ? (
            <div className="space-y-4 text-xs">
              <div className="text-center p-4 bg-dark-950/80 rounded-xl border border-dark-800">
                <p className="text-dark-400 font-bold uppercase">Overall Resume Score</p>
                <p className="text-4xl font-black text-emerald-400">{result.score}/100</p>
              </div>
              <div>
                <p className="font-bold text-white mb-1">Key Strengths:</p>
                <div className="space-y-1">
                  {result.keyStrengths?.map((s, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-emerald-400"><CheckCircle2 className="w-3.5 h-3.5" /> {s}</div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <p className="text-xs text-dark-400 text-center py-12">Click "Analyze Resume Score" to view report.</p>
          )}
        </Card>
      </div>
    </div>
  );
}
