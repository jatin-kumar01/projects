import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Briefcase, Clock, DollarSign, Send, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { Textarea } from '../../components/ui/Textarea.jsx';
import { Modal } from '../../components/ui/Modal.jsx';
import { projectService } from '../../services/projectService.js';
import { aiService } from '../../services/aiService.js';

export default function ProjectDetails() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isBidModalOpen, setIsBidModalOpen] = useState(false);

  const [bidAmount, setBidAmount] = useState(2500);
  const [deliveryDays, setDeliveryDays] = useState(7);
  const [proposalPitch, setProposalPitch] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [bidSubmitted, setBidSubmitted] = useState(false);

  useEffect(() => {
    async function loadProject() {
      try {
        const res = await projectService.getProject(id || '1');
        setProject(res.data || res);
      } catch (err) {
        console.error('Failed to load project details:', err);
      } finally {
        setLoading(false);
      }
    }
    loadProject();
  }, [id]);

  const handleGenerateAiPitch = async () => {
    setIsAiLoading(true);
    try {
      const res = await aiService.generateProposalPitch(id, ['React', 'Spring Boot', 'PostgreSQL'], project?.title);
      setProposalPitch(res.data?.pitch || res.pitch || '');
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleSubmitBid = async (e) => {
    e.preventDefault();
    try {
      await projectService.submitBid(id, {
        bidAmount,
        deliveryDays,
        proposalPitch
      });
      setBidSubmitted(true);
      setTimeout(() => {
        setBidSubmitted(false);
        setIsBidModalOpen(false);
      }, 2000);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="p-8 text-center text-dark-400">Loading project details...</div>;

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header */}
      <Card className="p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-black text-white">{project?.title || 'Senior Full Stack Engineer for FinTech Platform'}</h1>
              <Badge variant="success">OPEN</Badge>
            </div>
            <p className="text-xs text-dark-300">Posted by TechCorp Global • 2 hours ago</p>
          </div>
          <Button size="lg" icon={Send} onClick={() => setIsBidModalOpen(true)}>
            Submit Proposal Bid
          </Button>
        </div>

        {/* Specs Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-dark-950/80 rounded-xl border border-dark-800">
          <div>
            <p className="text-[11px] text-dark-400 font-bold uppercase">Budget Range</p>
            <p className="text-lg font-black text-emerald-400">${project?.budgetMin || 1500} - ${project?.budgetMax || 3500}</p>
          </div>
          <div>
            <p className="text-[11px] text-dark-400 font-bold uppercase">Category</p>
            <p className="text-sm font-bold text-white">{project?.category || 'Software Engineering'}</p>
          </div>
          <div>
            <p className="text-[11px] text-dark-400 font-bold uppercase">Est. Duration</p>
            <p className="text-sm font-bold text-white">2 - 4 Weeks</p>
          </div>
          <div>
            <p className="text-[11px] text-dark-400 font-bold uppercase">Total Bids</p>
            <p className="text-sm font-bold text-indigo-400">8 Proposals</p>
          </div>
        </div>
      </Card>

      {/* Description */}
      <Card className="p-8 space-y-6">
        <h2 className="text-lg font-bold text-white">Project Scope & Requirements</h2>
        <p className="text-sm text-dark-300 leading-relaxed whitespace-pre-wrap">
          {project?.description || 'We are looking for an experienced Full Stack Engineer to build a high-performance financial analytics portal. You will integrate Spring Boot microservices with a modern React 19 Tailwind dashboard.'}
        </p>

        <div className="pt-4 border-t border-dark-800 space-y-3">
          <h3 className="text-xs font-bold uppercase text-dark-400 tracking-wider">Required Technical Skills</h3>
          <div className="flex flex-wrap gap-2">
            {['React.js', 'Spring Boot', 'PostgreSQL', 'Docker', 'REST API', 'Redis'].map((s, idx) => (
              <Badge key={idx} variant="primary">{s}</Badge>
            ))}
          </div>
        </div>
      </Card>

      {/* Proposal Bid Modal */}
      <Modal isOpen={isBidModalOpen} onClose={() => setIsBidModalOpen(false)} title="Place Bid Proposal">
        {bidSubmitted ? (
          <div className="text-center py-8 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h3 className="text-lg font-bold text-white">Proposal Bid Submitted!</h3>
            <p className="text-xs text-dark-300">Your bid has been delivered to the client.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmitBid} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <Input label="Your Bid Price ($)" type="number" value={bidAmount} onChange={(e) => setBidAmount(e.target.value)} required />
              <Input label="Delivery Days" type="number" value={deliveryDays} onChange={(e) => setDeliveryDays(e.target.value)} required />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold uppercase text-dark-300">Proposal Cover Letter</label>
                <button type="button" onClick={handleGenerateAiPitch} disabled={isAiLoading} className="text-xs text-indigo-400 font-semibold flex items-center gap-1 hover:underline">
                  <Sparkles className="w-3.5 h-3.5" /> {isAiLoading ? 'Synthesizing...' : 'Synthesize with AI'}
                </button>
              </div>
              <Textarea value={proposalPitch} onChange={(e) => setProposalPitch(e.target.value)} rows={6} placeholder="Write your proposal pitch or click 'Synthesize with AI'..." required />
            </div>

            <Button type="submit" className="w-full" icon={Send}>Submit Proposal Bid</Button>
          </form>
        )}
      </Modal>
    </div>
  );
}
