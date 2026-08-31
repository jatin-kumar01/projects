import React from 'react';
import { Wallet, DollarSign, ArrowUpRight, ArrowDownLeft, ShieldCheck, FileText } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Badge } from '../../components/ui/Badge.jsx';

export default function EarningsAndWallet() {
  const transactions = [
    { id: 'tx-101', type: 'ESCROW_RELEASE', project: 'React 19 Dashboard Glassmorphic', amount: 1800, date: '2026-08-03', status: 'COMPLETED' },
    { id: 'tx-102', type: 'WITHDRAWAL', method: 'Bank Transfer (ACH)', amount: -1500, date: '2026-08-01', status: 'COMPLETED' },
    { id: 'tx-103', type: 'ESCROW_LOCKED', project: 'Spring Cloud Gateway Integration', amount: 3200, date: '2026-07-29', status: 'LOCKED_IN_ESCROW' }
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-black text-white">Earnings & Wallet Balance</h1>
        <p className="text-xs text-dark-300">View available funds, pending milestone escrows, and download invoices.</p>
      </div>

      {/* Wallet Balance Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="p-6 space-y-3 bg-gradient-to-tr from-indigo-900/30 to-violet-900/20 border-indigo-500/30">
          <p className="text-xs text-dark-400 font-bold uppercase">Available Balance</p>
          <h2 className="text-3xl font-black text-white">$4,850.00</h2>
          <Button size="sm" className="w-full">Withdraw Funds</Button>
        </Card>

        <Card className="p-6 space-y-3">
          <p className="text-xs text-dark-400 font-bold uppercase">Pending Escrow</p>
          <h2 className="text-3xl font-black text-amber-400">$3,200.00</h2>
          <p className="text-xs text-dark-300">Locked safely until milestone approval.</p>
        </Card>

        <Card className="p-6 space-y-3">
          <p className="text-xs text-dark-400 font-bold uppercase">Total Lifetime Earnings</p>
          <h2 className="text-3xl font-black text-emerald-400">$24,850.00</h2>
          <p className="text-xs text-dark-300">14 Completed Projects</p>
        </Card>
      </div>

      {/* Transaction History */}
      <Card className="p-6 space-y-4">
        <h2 className="text-lg font-bold text-white">Financial Transaction Ledger</h2>
        <div className="space-y-3">
          {transactions.map((tx) => (
            <div key={tx.id} className="flex items-center justify-between p-4 bg-dark-950/60 rounded-xl border border-dark-800 text-sm">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${tx.amount > 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                  {tx.amount > 0 ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                </div>
                <div>
                  <p className="font-bold text-white">{tx.project || tx.method}</p>
                  <p className="text-xs text-dark-400">{tx.type} • {tx.date}</p>
                </div>
              </div>

              <div className="text-right">
                <p className={`font-black ${tx.amount > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {tx.amount > 0 ? `+$${tx.amount}` : `-$${Math.abs(tx.amount)}`}
                </p>
                <Badge variant={tx.status === 'COMPLETED' ? 'success' : 'warning'} size="sm">
                  {tx.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
