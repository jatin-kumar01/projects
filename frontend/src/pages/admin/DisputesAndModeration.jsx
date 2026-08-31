import React, { useState } from 'react';
import { AlertTriangle, ShieldCheck, Trash2, MessageSquare } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Badge } from '../../components/ui/Badge.jsx';

export default function DisputesAndModeration() {
  const [disputes, setDisputes] = useState([
    { id: 'dsp-1', project: 'React 19 Dashboard Glassmorphic', reporter: 'Client #204', reason: 'Delay in milestone deliverable submission', status: 'OPEN_DISPUTE' }
  ]);

  const [reviews, setReviews] = useState([
    { id: 'rev-1', author: 'User #901', rating: 1, text: 'Spam review with fake rating.', status: 'FLAGGED' }
  ]);

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-black text-white">Disputes, Reports & Review Moderation</h1>
        <p className="text-xs text-dark-300">Resolve platform complaints, mediate milestone escrow disputes, and remove abusive content.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Disputes */}
        <Card className="p-6 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-400" /> Active Disputes
          </h2>
          <div className="space-y-3">
            {disputes.map((d) => (
              <div key={d.id} className="p-4 bg-dark-950/60 rounded-xl border border-dark-800 space-y-2 text-xs">
                <div className="flex justify-between items-center font-bold text-white">
                  <span>{d.project}</span>
                  <Badge variant="warning">{d.status}</Badge>
                </div>
                <p className="text-dark-300">{d.reason}</p>
                <div className="pt-2 flex gap-2">
                  <Button size="sm" variant="primary">Resolve Dispute</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Reviews Moderation */}
        <Card className="p-6 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-indigo-400" /> Flagged Reviews
          </h2>
          <div className="space-y-3">
            {reviews.map((r) => (
              <div key={r.id} className="p-4 bg-dark-950/60 rounded-xl border border-dark-800 space-y-2 text-xs">
                <div className="flex justify-between items-center font-bold text-white">
                  <span>{r.author} (⭐ {r.rating})</span>
                  <Badge variant="danger">{r.status}</Badge>
                </div>
                <p className="text-dark-300 italic">"{r.text}"</p>
                <div className="pt-2 flex gap-2">
                  <Button size="sm" variant="danger" icon={Trash2} onClick={() => setReviews(reviews.filter(item => item.id !== r.id))}>Remove Abusive Review</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
