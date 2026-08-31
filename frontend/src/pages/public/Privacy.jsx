import React from 'react';
import { Card } from '../../components/ui/Card.jsx';

export default function Privacy() {
  return (
    <div className="min-h-screen bg-dark-950 py-16 px-4 max-w-4xl mx-auto space-y-8 text-dark-100">
      <h1 className="text-3xl font-black text-white">Privacy Policy</h1>
      <Card className="p-8 space-y-4 text-xs text-dark-300 leading-relaxed">
        <p className="font-semibold text-white">Last Updated: August 2026</p>
        <p>SkillBid values your privacy. We collect personal profile information, transaction logs, and bid submissions to provide marketplace services and secure escrow transactions.</p>
        <h3 className="text-sm font-bold text-white pt-2">Data Protection & Security</h3>
        <p>All sensitive credentials and authentication tokens are secured with JWT and BCrypt hashing. We do not sell user data to third parties.</p>
      </Card>
    </div>
  );
}
