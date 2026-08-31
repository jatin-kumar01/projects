import React, { useState } from 'react';
import { ShieldAlert, Trash2, Edit3, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Badge } from '../../components/ui/Badge.jsx';

export default function ProjectModeration() {
  const [projects, setProjects] = useState([
    { id: '1', title: 'Senior Full Stack Engineer for FinTech Platform', client: 'TechCorp Global', budget: '$1,500 - $3,500', status: 'APPROVED' },
    { id: '2', title: 'Crypto Gambling Script Installation (Flagged)', client: 'Unknown User', budget: '$500 - $1,000', status: 'FLAGGED_INAPPROPRIATE' }
  ]);

  const handleDelete = (id) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  const handleApprove = (id) => {
    setProjects(projects.map(p => p.id === id ? { ...p, status: 'APPROVED' } : p));
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-black text-white">Project Job Postings Moderation</h1>
        <p className="text-xs text-dark-300">Audit, approve, edit, or delete non-compliant or inappropriate job posts.</p>
      </div>

      <div className="space-y-4">
        {projects.map((p) => (
          <Card key={p.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <h3 className="text-lg font-bold text-white">{p.title}</h3>
                <Badge variant={p.status === 'APPROVED' ? 'success' : 'danger'}>{p.status}</Badge>
              </div>
              <p className="text-xs text-dark-300">Posted by {p.client} • Budget: {p.budget}</p>
            </div>

            <div className="flex gap-2">
              {p.status !== 'APPROVED' && (
                <Button size="sm" variant="primary" icon={CheckCircle2} onClick={() => handleApprove(p.id)}>Approve Job</Button>
              )}
              <Button size="sm" variant="danger" icon={Trash2} onClick={() => handleDelete(p.id)}>Delete Job</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
