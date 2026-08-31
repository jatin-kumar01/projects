import React, { useState } from 'react';
import { CheckCircle2, Clock, DollarSign, Star, ShieldCheck, FileCheck, RefreshCw } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { Textarea } from '../../components/ui/Textarea.jsx';

export default function ClientProjectProgress() {
  const [workSubmitted, setWorkSubmitted] = useState(true);
  const [isApproved, setIsApproved] = useState(false);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('Exceptional work delivery! High-performance code and daily updates.');

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-black text-white">Active Contract & Milestone Progress</h1>
        <p className="text-xs text-dark-300">Senior Full Stack Engineer for FinTech Platform • Hired: Alex Morgan ($2,400 Escrow)</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="p-6 space-y-2">
          <p className="text-xs text-dark-400 font-bold uppercase">Locked Escrow</p>
          <h2 className="text-2xl font-black text-amber-400">$2,400.00</h2>
          <Badge variant="warning">FUNDED IN VAULT</Badge>
        </Card>

        <Card className="p-6 space-y-2">
          <p className="text-xs text-dark-400 font-bold uppercase">Milestones Status</p>
          <h2 className="text-2xl font-black text-white">1 / 1 Deliverable</h2>
          <Badge variant="info">WORK SUBMITTED FOR REVIEW</Badge>
        </Card>

        <Card className="p-6 space-y-2">
          <p className="text-xs text-dark-400 font-bold uppercase">Estimated Completion</p>
          <h2 className="text-2xl font-black text-emerald-400">On Schedule</h2>
          <Badge variant="success">ACTIVE CONTRACT</Badge>
        </Card>
      </div>

      {/* Work Deliverable Review Card */}
      <Card className="p-8 space-y-6">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <FileCheck className="w-5 h-5 text-indigo-400" /> Milestone Deliverable Submission
        </h2>

        <div className="p-4 bg-dark-950/80 rounded-xl border border-dark-800 space-y-2 text-xs text-dark-200">
          <p className="font-bold text-white">Submitted Deliverable Notes:</p>
          <p className="italic">"Completed Spring Boot microservices JWT validation filter and React 19 glassmorphic dashboard layout with full unit test coverage."</p>
          <p className="text-indigo-400 pt-2 font-mono">Repository: github.com/skillbid/fintech-microservices-v1</p>
        </div>

        {isApproved ? (
          <div className="p-6 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl space-y-4 text-center">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
            <div>
              <h3 className="text-lg font-bold text-white">Milestone Approved & $2,400 Escrow Released!</h3>
              <p className="text-xs text-emerald-400">Project marked as COMPLETED. Thank you for using SkillBid.</p>
            </div>

            {/* Review Box */}
            <div className="pt-4 border-t border-emerald-500/20 text-left space-y-3">
              <h4 className="text-xs font-bold uppercase text-white">Your Submitted Review</h4>
              <div className="flex gap-1 text-amber-400 text-sm font-bold">
                {'★'.repeat(rating)} <span className="text-dark-300 text-xs ml-2">({rating}.0 / 5.0)</span>
              </div>
              <p className="text-xs text-dark-200 italic">{reviewText}</p>
            </div>
          </div>
        ) : (
          <div className="space-y-4 pt-4 border-t border-dark-800">
            <h3 className="text-sm font-bold text-white">Review Deliverable & Release Escrow Payment</h3>
            <Textarea label="Feedback & Review for Freelancer" value={reviewText} onChange={(e) => setReviewText(e.target.value)} rows={3} />
            <div className="flex gap-3">
              <Button variant="primary" icon={CheckCircle2} onClick={() => setIsApproved(true)}>Approve Work & Release $2,400 Payment</Button>
              <Button variant="outline" icon={RefreshCw}>Request Revisions</Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
