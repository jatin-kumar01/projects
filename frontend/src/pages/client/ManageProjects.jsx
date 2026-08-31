import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Edit3, Trash2, Users, Briefcase } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { Textarea } from '../../components/ui/Textarea.jsx';
import { Modal } from '../../components/ui/Modal.jsx';

export default function ManageProjects() {
  const [projects, setProjects] = useState([
    { id: '1', title: 'Senior Full Stack Engineer for FinTech Platform', category: 'Software Engineering', budgetMin: 1500, budgetMax: 3500, bidsCount: 8, status: 'OPEN', deadline: '2026-08-30' },
    { id: '2', title: 'React 19 Dashboard Component Design System', category: 'Web Development', budgetMin: 1200, budgetMax: 2000, bidsCount: 5, status: 'OPEN', deadline: '2026-08-25' },
    { id: '3', title: 'Spring Cloud Microservices High-Concurrency Audit', category: 'DevOps & Cloud', budgetMin: 3000, budgetMax: 6000, bidsCount: 12, status: 'IN_PROGRESS', deadline: '2026-09-15' }
  ]);

  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [newProject, setNewProject] = useState({ title: '', category: 'Software Engineering', budgetMin: 1000, budgetMax: 3000, description: '' });

  const handlePostProject = (e) => {
    e.preventDefault();
    const created = { id: `proj-${Date.now()}`, ...newProject, bidsCount: 0, status: 'OPEN', deadline: '2026-09-01' };
    setProjects([created, ...projects]);
    setIsPostModalOpen(false);
  };

  const handleDelete = (id) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-white">Manage Posted Job Openings</h1>
          <p className="text-xs text-dark-300">Create, edit, or remove project job listings and evaluate candidate proposals.</p>
        </div>
        <Button icon={PlusCircle} onClick={() => setIsPostModalOpen(true)}>Post New Job</Button>
      </div>

      <div className="space-y-4">
        {projects.map((proj) => (
          <Card key={proj.id} className="p-6 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-bold text-white">{proj.title}</h3>
                  <Badge variant={proj.status === 'OPEN' ? 'success' : 'info'}>{proj.status}</Badge>
                </div>
                <p className="text-xs text-dark-300">{proj.category} • Deadline: {proj.deadline}</p>
              </div>

              <div className="text-right">
                <p className="text-xl font-black text-emerald-400">${proj.budgetMin} - ${proj.budgetMax}</p>
                <p className="text-xs text-indigo-400 font-semibold">{proj.bidsCount} Candidate Bids Received</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-dark-800 text-xs">
              <Link to={`/client/projects/${proj.id}/bids`}>
                <Button size="sm" icon={Users}>Compare & Hire Bidders ({proj.bidsCount})</Button>
              </Link>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" icon={Edit3}>Edit Job</Button>
                <Button variant="danger" size="sm" icon={Trash2} onClick={() => handleDelete(proj.id)}>Delete Job</Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal isOpen={isPostModalOpen} onClose={() => setIsPostModalOpen(false)} title="Post New Job Opening">
        <form onSubmit={handlePostProject} className="space-y-4">
          <Input label="Project Title" value={newProject.title} onChange={(e) => setNewProject({ ...newProject, title: e.target.value })} required />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Min Budget ($)" type="number" value={newProject.budgetMin} onChange={(e) => setNewProject({ ...newProject, budgetMin: e.target.value })} required />
            <Input label="Max Budget ($)" type="number" value={newProject.budgetMax} onChange={(e) => setNewProject({ ...newProject, budgetMax: e.target.value })} required />
          </div>
          <Textarea label="Job Description & Requirements" value={newProject.description} onChange={(e) => setNewProject({ ...newProject, description: e.target.value })} rows={5} required />
          <Button type="submit" className="w-full">Publish Job Posting</Button>
        </form>
      </Modal>
    </div>
  );
}
