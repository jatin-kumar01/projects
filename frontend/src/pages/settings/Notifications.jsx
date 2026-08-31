import React from 'react';
import { Bell, CheckCircle2, MessageSquare, DollarSign } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Badge } from '../../components/ui/Badge.jsx';

export default function Notifications() {
  const notifications = [
    { id: 1, title: 'Your proposal was accepted by TechCorp Global', time: '1 hour ago', type: 'HIRED' },
    { id: 2, title: 'Milestone deposit $2,400 locked in escrow', time: '2 hours ago', type: 'ESCROW' },
    { id: 3, title: 'New client message received', time: '5 hours ago', type: 'MESSAGE' }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-black text-white">Notifications & Activity Stream</h1>
        <p className="text-xs text-dark-300">Stay updated on bid responses, escrow deposits, and client messages.</p>
      </div>

      <Card className="p-6 space-y-3">
        {notifications.map((n) => (
          <div key={n.id} className="flex items-center justify-between p-4 bg-dark-950/60 rounded-xl border border-dark-800 text-xs">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-indigo-500/10 text-indigo-400 rounded-lg border border-indigo-500/20">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-white">{n.title}</p>
                <p className="text-dark-400">{n.time}</p>
              </div>
            </div>
            <Badge variant="primary">{n.type}</Badge>
          </div>
        ))}
      </Card>
    </div>
  );
}
