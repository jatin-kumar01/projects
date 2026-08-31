import React, { useState } from 'react';
import { Sparkles, Download } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { Textarea } from '../../components/ui/Textarea.jsx';

export default function ResumeBuilder() {
  const [formData, setFormData] = useState({ name: 'Alex Morgan', title: 'Full Stack Engineer', summary: 'Architecting scalable microservices.' });
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-gradient-to-r from-violet-900/40 via-indigo-900/30 to-dark-900 border border-violet-500/20 p-8 rounded-2xl">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-violet-400" /> ✨ AI Resume Builder
        </h1>
        <p className="text-xs text-dark-300 mt-1">Generate a formatted, ATS-compliant PDF resume formatted for enterprise client review.</p>
      </div>

      <Card className="p-8 space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <Input label="Full Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
          <Input label="Target Title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
        </div>
        <Textarea label="Professional Summary" value={formData.summary} onChange={(e) => setFormData({ ...formData, summary: e.target.value })} rows={4} />
        <Button icon={Download} className="w-full">Generate & Download Formatted Resume PDF</Button>
      </Card>
    </div>
  );
}
