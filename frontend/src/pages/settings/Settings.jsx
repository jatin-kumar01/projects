import React, { useState } from 'react';
import { Settings as SettingsIcon, Lock, Bell, Shield, Key } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Input } from '../../components/ui/Input.jsx';

export default function Settings() {
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-black text-white">Account Settings & Security</h1>
        <p className="text-xs text-dark-300">Manage password credentials, authentication security, and email preferences.</p>
      </div>

      <Card className="p-8 space-y-6">
        <form onSubmit={handleSave} className="space-y-4">
          <Input label="Current Password" type="password" placeholder="••••••••" required />
          <Input label="New Password" type="password" placeholder="••••••••" required />
          <Input label="Confirm New Password" type="password" placeholder="••••••••" required />

          <div className="pt-4 border-t border-dark-800 space-y-2">
            <h3 className="text-xs font-bold uppercase text-white">Notification Preferences</h3>
            <label className="flex items-center gap-2 text-xs text-dark-300">
              <input type="checkbox" defaultChecked className="rounded bg-dark-900 border-dark-700 text-indigo-500" />
              Receive email notifications for hire offers and escrow deposits
            </label>
          </div>

          <Button type="submit" className="w-full">Save Settings</Button>
          {saved && <p className="text-xs text-emerald-400 font-bold text-center">Settings saved successfully!</p>}
        </form>
      </Card>
    </div>
  );
}
