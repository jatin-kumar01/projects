import React, { useState } from 'react';
import { Users, ShieldAlert, CheckCircle2, XCircle, Search, UserCheck } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { Input } from '../../components/ui/Input.jsx';

export default function UserManagement() {
  const [users, setUsers] = useState([
    { id: 'usr-1', name: 'Alex Morgan', email: 'freelancer1@skillbid.com', role: 'ROLE_FREELANCER', status: 'ACTIVE', company: '-' },
    { id: 'usr-2', name: 'TechCorp Global', email: 'client1@skillbid.com', role: 'ROLE_CLIENT', status: 'PENDING_APPROVAL', company: 'TechCorp Inc.' },
    { id: 'usr-3', name: 'DevStudio LLC', email: 'client2@skillbid.com', role: 'ROLE_CLIENT', status: 'ACTIVE', company: 'DevStudio' }
  ]);

  const [search, setSearch] = useState('');

  const handleStatusToggle = (id, newStatus) => {
    setUsers(users.map(u => u.id === id ? { ...u, status: newStatus } : u));
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl font-black text-white">Platform User & Company Management</h1>
        <p className="text-xs text-dark-300">Moderate accounts, approve company registrations, and suspend policy violators.</p>
      </div>

      <Card className="p-6">
        <Input placeholder="Search users by name, email or company..." icon={Search} value={search} onChange={(e) => setSearch(e.target.value)} />
      </Card>

      <Card p={0} className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-dark-800 bg-dark-900/60 text-[11px] font-bold uppercase tracking-wider text-dark-400">
                <th className="py-4 px-6">User / Company</th>
                <th className="py-4 px-6">Email</th>
                <th className="py-4 px-6">Role</th>
                <th className="py-4 px-6">Account Status</th>
                <th className="py-4 px-6 text-right">Moderation Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-800 text-sm">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-dark-800/40">
                  <td className="py-4 px-6 font-bold text-white">{u.name}</td>
                  <td className="py-4 px-6 text-dark-300">{u.email}</td>
                  <td className="py-4 px-6">
                    <Badge variant={u.role.includes('CLIENT') ? 'info' : 'primary'}>{u.role.replace('ROLE_', '')}</Badge>
                  </td>
                  <td className="py-4 px-6">
                    <Badge variant={u.status === 'ACTIVE' ? 'success' : u.status === 'PENDING_APPROVAL' ? 'warning' : 'danger'}>{u.status}</Badge>
                  </td>
                  <td className="py-4 px-6 text-right space-x-2">
                    {u.status === 'PENDING_APPROVAL' && (
                      <Button size="sm" variant="primary" icon={UserCheck} onClick={() => handleStatusToggle(u.id, 'ACTIVE')}>Approve Company</Button>
                    )}
                    {u.status === 'ACTIVE' ? (
                      <Button size="sm" variant="danger" icon={XCircle} onClick={() => handleStatusToggle(u.id, 'SUSPENDED')}>Suspend User</Button>
                    ) : u.status === 'SUSPENDED' && (
                      <Button size="sm" variant="outline" icon={CheckCircle2} onClick={() => handleStatusToggle(u.id, 'ACTIVE')}>Reactivate</Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
