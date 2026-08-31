import React from 'react';
import { Card } from '../../components/ui/Card.jsx';

export default function Terms() {
  return (
    <div className="min-h-screen bg-dark-950 py-16 px-4 max-w-4xl mx-auto space-y-8 text-dark-100">
      <h1 className="text-3xl font-black text-white">Terms & Conditions</h1>
      <Card className="p-8 space-y-4 text-xs text-dark-300 leading-relaxed">
        <p className="font-semibold text-white">Effective Date: August 2026</p>
        <p>By registering an account on SkillBid as a Freelancer or Client, you agree to abide by platform bidding integrity, escrow release terms, and dispute resolution guidelines.</p>
        <h3 className="text-sm font-bold text-white pt-2">Escrow Agreement</h3>
        <p>Milestone funds deposited into escrow are held securely until work deliverables are reviewed by the client or mediated by platform administration.</p>
      </Card>
    </div>
  );
}
