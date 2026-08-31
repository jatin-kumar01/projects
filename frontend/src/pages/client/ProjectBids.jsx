import React, { useState } from 'react';
import { UserCheck, Star, DollarSign, Clock, MessageSquare, Award, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { Link } from 'react-router-dom';

export default function ProjectBids() {
  const [bidders, setBidders] = useState([
    { id: 'b-1', name: 'Alex Morgan', title: 'Senior Full Stack Engineer', rating: 4.95, completedJobs: 14, bidPrice: 2400, deliveryDays: 6, pitch: 'I will build your high-performance microservices and React 19 UI with 100% test coverage.', skills: ['React', 'Spring Boot', 'PostgreSQL'] },
    { id: 'b-2', name: 'Sarah Jenkins', title: 'Cloud & System Architect', rating: 4.88, completedJobs: 22, bidPrice: 2800, deliveryDays: 5, pitch: 'Expert in Docker containerization, Spring Cloud Gateway, and Redis concurrency caching.', skills: ['Docker', 'Spring Boot', 'Redis'] }
  ]);

  const [hiredId, setHiredId] = useState(null);

  const handleHire = (id) => {
    setHiredId(id);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-black text-white">Compare Received Proposals & Hire Candidate</h1>
        <p className="text-xs text-dark-300">Senior Full Stack Engineer for FinTech Platform • 2 Bids Active</p>
      </div>

      <div className="space-y-6">
        {bidders.map((b) => (
          <Card key={b.id} className={`p-6 space-y-4 ${hiredId === b.id ? 'border-emerald-500 bg-emerald-500/5' : ''}`}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white font-bold text-xl">
                  {b.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    {b.name} <Badge variant="success">⭐ {b.rating}</Badge>
                  </h3>
                  <p className="text-xs text-indigo-400 font-semibold">{b.title}</p>
                  <p className="text-xs text-dark-300">{b.completedJobs} Projects Completed</p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-2xl font-black text-emerald-400">${b.bidPrice}</p>
                <p className="text-xs text-dark-400">{b.deliveryDays} Days Delivery</p>
              </div>
            </div>

            <div className="p-4 bg-dark-950/60 rounded-xl border border-dark-800 text-xs text-dark-200">
              <p className="font-semibold text-white mb-1">Proposal Pitch:</p>
              <p className="italic">{b.pitch}</p>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex gap-1.5">
                {b.skills.map((s, idx) => (
                  <Badge key={idx} variant="primary" size="sm">{s}</Badge>
                ))}
              </div>

              {hiredId === b.id ? (
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5" /> Freelancer Hired & Escrow Funded!
                </div>
              ) : (
                <div className="flex gap-2">
                  <Link to="/messages"><Button variant="outline" size="sm" icon={MessageSquare}>Chat Candidate</Button></Link>
                  <Button size="sm" icon={UserCheck} onClick={() => handleHire(b.id)}>Hire Candidate</Button>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
