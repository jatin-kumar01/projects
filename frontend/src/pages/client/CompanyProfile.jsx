import React, { useContext, useState } from 'react';
import { Building2, Globe, Users, Edit3, ShieldCheck } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { Textarea } from '../../components/ui/Textarea.jsx';
import { Modal } from '../../components/ui/Modal.jsx';

export default function CompanyProfile() {
  const { user } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);

  const [company, setCompany] = useState({
    name: 'TechCorp Global Ltd.',
    industry: 'Financial Technology & Cloud Engineering',
    website: 'https://techcorp.example.com',
    teamSize: '50 - 200 Employees',
    bio: 'TechCorp is a leading enterprise FinTech provider scaling cloud microservices and decentralized payment solutions across North America and Europe.',
    location: 'New York, NY',
    verified: true
  });

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <Card className="p-8 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-violet-500/20">
              <Building2 className="w-10 h-10" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-black text-white">{company.name}</h1>
                <Badge variant="success">VERIFIED COMPANY</Badge>
              </div>
              <p className="text-xs text-indigo-400 font-semibold">{company.industry}</p>
              <p className="text-xs text-dark-300">📍 {company.location} • {company.teamSize}</p>
            </div>
          </div>

          <Button icon={Edit3} onClick={() => setIsEditing(true)}>Edit Company Profile</Button>
        </div>

        <div className="pt-6 border-t border-dark-800 space-y-3">
          <h3 className="text-sm font-bold text-white">About Company</h3>
          <p className="text-xs text-dark-300 leading-relaxed">{company.bio}</p>
          <div className="pt-2">
            <a href={company.website} target="_blank" rel="noreferrer" className="text-xs text-indigo-400 font-semibold inline-flex items-center gap-1.5 hover:underline">
              <Globe className="w-4 h-4" /> {company.website}
            </a>
          </div>
        </div>
      </Card>

      <Modal isOpen={isEditing} onClose={() => setIsEditing(false)} title="Edit Company Details">
        <form onSubmit={(e) => { e.preventDefault(); setIsEditing(false); }} className="space-y-4">
          <Input label="Company Name" value={company.name} onChange={(e) => setCompany({ ...company, name: e.target.value })} />
          <Input label="Industry" value={company.industry} onChange={(e) => setCompany({ ...company, industry: e.target.value })} />
          <Input label="Website URL" value={company.website} onChange={(e) => setCompany({ ...company, website: e.target.value })} />
          <Textarea label="Company Overview" value={company.bio} onChange={(e) => setCompany({ ...company, bio: e.target.value })} rows={4} />
          <Button type="submit" className="w-full">Save Profile</Button>
        </form>
      </Modal>
    </div>
  );
}
