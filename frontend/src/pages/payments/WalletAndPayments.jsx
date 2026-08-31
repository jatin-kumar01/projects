import React from 'react';
import { Wallet, ShieldCheck, Download, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Badge } from '../../components/ui/Badge.jsx';

export default function WalletAndPayments() {
  const invoices = [
    { id: 'INV-2026-001', project: 'React 19 Dashboard Component Library', amount: '$1,800.00', date: '2026-08-02', status: 'PAID' },
    { id: 'INV-2026-002', project: 'Senior Full Stack FinTech Portal', amount: '$2,400.00', date: '2026-08-04', status: 'IN_ESCROW' }
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-black text-white">Platform Payments, Escrow & Invoices</h1>
        <p className="text-xs text-dark-300">Manage wallet funding, escrow release locks, and download PDF invoices.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="p-6 space-y-2 bg-gradient-to-tr from-indigo-900/40 to-violet-900/20 border-indigo-500/30">
          <p className="text-xs text-dark-400 font-bold uppercase">Wallet Balance</p>
          <h2 className="text-3xl font-black text-white">$4,850.00</h2>
          <Button size="sm" className="w-full">Add / Withdraw Funds</Button>
        </Card>

        <Card className="p-6 space-y-2">
          <p className="text-xs text-dark-400 font-bold uppercase">Locked Escrow Vault</p>
          <h2 className="text-3xl font-black text-amber-400">$2,400.00</h2>
          <Badge variant="warning">SECURE VAULT</Badge>
        </Card>

        <Card className="p-6 space-y-2">
          <p className="text-xs text-dark-400 font-bold uppercase">Invoices Generated</p>
          <h2 className="text-3xl font-black text-emerald-400">12 Paid</h2>
          <Badge variant="success">TAX COMPLIANT</Badge>
        </Card>
      </div>

      <Card className="p-6 space-y-4">
        <h2 className="text-lg font-bold text-white">Billing Invoices & Receipts</h2>
        <div className="space-y-3">
          {invoices.map((inv) => (
            <div key={inv.id} className="flex items-center justify-between p-4 bg-dark-950/60 rounded-xl border border-dark-800 text-xs">
              <div>
                <p className="font-bold text-white">{inv.project}</p>
                <p className="text-dark-400">{inv.id} • Issued {inv.date}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-black text-emerald-400 text-sm">{inv.amount}</span>
                <Badge variant={inv.status === 'PAID' ? 'success' : 'warning'}>{inv.status}</Badge>
                <Button size="sm" variant="outline" icon={Download}>PDF Invoice</Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
