import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, CheckCircle2, Clock, XCircle, Edit3, Trash2 } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Badge } from '../../components/ui/Badge.jsx';

export default function MyBids() {
  const [bids, setBids] = useState([
    { id: 'bid-1', projectTitle: 'Senior Full Stack Engineer for FinTech Platform', clientName: 'TechCorp Global', bidAmount: 2500, deliveryDays: 7, status: 'PROPOSED', date: '2026-08-04' },
    { id: 'bid-2', projectTitle: 'React 19 Dashboard Glassmorphic Component Library', clientName: 'DevStudio Inc.', bidAmount: 1800, deliveryDays: 5, status: 'ACCEPTED', date: '2026-08-02' },
    { id: 'bid-3', projectTitle: 'Spring Cloud Gateway Jwt Security Integration', clientName: 'CloudScale LLC', bidAmount: 3200, deliveryDays: 10, status: 'REJECTED', date: '2026-07-28' }
  ]);

  const handleWithdraw = (id) => {
    setBids(bids.filter(b => b.id !== id));
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-white">My Submitted Bids & Proposals</h1>
          <p className="text-xs text-dark-300">Track proposal statuses, manage hire offers, and edit active bids.</p>
        </div>
        <Link to="/projects"><Button>Browse More Projects</Button></Link>
      </div>

      <div className="space-y-4">
        {bids.map((bid) => (
          <Card key={bid.id} className="p-6 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-bold text-white">{bid.projectTitle}</h3>
                  <Badge variant={bid.status === 'ACCEPTED' ? 'success' : bid.status === 'PROPOSED' ? 'warning' : 'danger'}>
                    {bid.status}
                  </Badge>
                </div>
                <p className="text-xs text-dark-300">Client: {bid.clientName} • Applied {bid.date}</p>
              </div>

              <div className="text-right">
                <p className="text-xl font-black text-emerald-400">${bid.bidAmount}</p>
                <p className="text-xs text-dark-400">{bid.deliveryDays} Days Delivery</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-dark-800 text-xs">
              <span className="text-dark-400">Proposal Reference #{bid.id}</span>
              {bid.status === 'PROPOSED' && (
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" icon={Edit3}>Edit Bid</Button>
                  <Button variant="danger" size="sm" icon={Trash2} onClick={() => handleWithdraw(bid.id)}>Withdraw Bid</Button>
                </div>
              )}
              {bid.status === 'ACCEPTED' && (
                <Link to="/messages"><Button size="sm">Open Client Chat</Button></Link>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
