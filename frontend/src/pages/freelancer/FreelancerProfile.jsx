import React, { useContext, useState } from 'react';
import { User, Award, Briefcase, GraduationCap, FileText, Upload, Edit3, Plus, Trash2, CheckCircle2, Download, Eye } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { Textarea } from '../../components/ui/Textarea.jsx';
import { Modal } from '../../components/ui/Modal.jsx';

export default function FreelancerProfile() {
  const { user } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const [skills, setSkills] = useState(['React.js', 'Spring Boot', 'PostgreSQL', 'Docker', 'Tailwind CSS', 'Microservices']);
  const [newSkill, setNewSkill] = useState('');

  const [profileData, setProfileData] = useState({
    fullName: user?.name || 'Alex Morgan',
    title: 'Senior Fullstack & Cloud Architect',
    bio: 'Passionate software engineer with 6+ years of experience building distributed microservices, real-time messaging pipelines, and modern React UIs.',
    hourlyRate: 65,
    location: 'San Francisco, CA',
    experience: [
      { id: 1, role: 'Lead Architect', company: 'TechCorp Enterprise', period: '2023 - Present', desc: 'Designed high-throughput microservices handling 50k RPS.' },
      { id: 2, role: 'Full Stack Engineer', company: 'DevStudio Inc.', period: '2020 - 2023', desc: 'Built React web apps and Spring Boot REST APIs.' }
    ],
    education: [
      { id: 1, degree: 'B.S. Computer Science', school: 'University of California, Berkeley', year: '2020' }
    ],
    certificates: [
      { id: 1, name: 'AWS Certified Solutions Architect', issuer: 'Amazon Web Services', year: '2024' },
      { id: 2, name: 'Spring Certified Professional', issuer: 'VMware', year: '2023' }
    ],
    portfolio: [
      { id: 1, title: 'FinTech Payment Gateway Dashboard', category: 'Web App', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80', desc: 'Real-time financial telemetry dashboard.' },
      { id: 2, title: 'AI Resume Analytics SaaS', category: 'AI Suite', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80', desc: 'Automated career matching tool.' }
    ],
    resumeFileName: 'Alex_Morgan_Resume_2026.pdf'
  });

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Profile Header */}
      <Card className="p-8 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white text-3xl font-black shadow-xl shadow-indigo-500/25">
            {profileData.fullName.charAt(0)}
          </div>

          <div className="flex-1 text-center md:text-left space-y-2">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <h1 className="text-2xl font-black text-white">{profileData.fullName}</h1>
              <Badge variant="success" size="md">VERIFIED PRO</Badge>
            </div>
            <p className="text-sm font-semibold text-indigo-400">{profileData.title}</p>
            <p className="text-xs text-dark-300 max-w-2xl leading-relaxed">{profileData.bio}</p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-1 text-xs text-dark-400">
              <span>📍 {profileData.location}</span>
              <span className="text-emerald-400 font-bold">${profileData.hourlyRate}/hr</span>
              <span>⭐ 4.95 (28 Reviews)</span>
            </div>
          </div>

          <Button icon={Edit3} onClick={() => setIsEditing(true)}>
            Edit Profile
          </Button>
        </div>
      </Card>

      {/* Tabs */}
      <div className="flex gap-3 border-b border-dark-800 pb-3">
        {['overview', 'portfolio', 'resume', 'certificates'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
              activeTab === tab
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                : 'text-dark-400 hover:text-white hover:bg-dark-800'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Contents */}
      {activeTab === 'overview' && (
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            {/* Experience */}
            <Card className="p-6 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-indigo-400" /> Work Experience
              </h3>
              <div className="space-y-4">
                {profileData.experience.map((exp) => (
                  <div key={exp.id} className="p-4 bg-dark-950/60 rounded-xl border border-dark-800 space-y-1">
                    <div className="flex justify-between items-center text-sm font-bold text-white">
                      <span>{exp.role}</span>
                      <span className="text-xs text-indigo-400">{exp.period}</span>
                    </div>
                    <p className="text-xs text-dark-300 font-semibold">{exp.company}</p>
                    <p className="text-xs text-dark-400">{exp.desc}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Education */}
            <Card className="p-6 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-violet-400" /> Education
              </h3>
              <div className="space-y-3">
                {profileData.education.map((edu) => (
                  <div key={edu.id} className="p-4 bg-dark-950/60 rounded-xl border border-dark-800">
                    <p className="text-sm font-bold text-white">{edu.degree}</p>
                    <p className="text-xs text-dark-300">{edu.school} ({edu.year})</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column: Skills */}
          <Card className="p-6 space-y-4">
            <h3 className="text-lg font-bold text-white">Skills & Expertise</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, idx) => (
                <Badge key={idx} variant="primary" className="py-1">
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Portfolio Tab */}
      {activeTab === 'portfolio' && (
        <div className="grid md:grid-cols-2 gap-6">
          {profileData.portfolio.map((item) => (
            <Card key={item.id} className="p-4 space-y-3">
              <img src={item.image} alt={item.title} className="w-full h-48 object-cover rounded-xl" />
              <div className="space-y-1">
                <Badge variant="info" size="sm">{item.category}</Badge>
                <h4 className="text-base font-bold text-white">{item.title}</h4>
                <p className="text-xs text-dark-300">{item.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Resume Tab */}
      {activeTab === 'resume' && (
        <Card className="p-8 text-center space-y-6 max-w-xl mx-auto">
          <FileText className="w-12 h-12 text-indigo-400 mx-auto" />
          <div>
            <h3 className="text-xl font-bold text-white">Curriculum Vitae / Resume</h3>
            <p className="text-xs text-dark-300 mt-1">{profileData.resumeFileName}</p>
          </div>
          <div className="flex justify-center gap-3">
            <Button icon={Download} variant="primary">Download Resume</Button>
            <Button icon={Upload} variant="outline">Upload New Resume</Button>
          </div>
        </Card>
      )}

      {/* Certificates Tab */}
      {activeTab === 'certificates' && (
        <div className="grid md:grid-cols-2 gap-6">
          {profileData.certificates.map((cert) => (
            <Card key={cert.id} className="p-6 space-y-2">
              <Award className="w-8 h-8 text-amber-400" />
              <h4 className="text-base font-bold text-white">{cert.name}</h4>
              <p className="text-xs text-dark-300">{cert.issuer} • Issued {cert.year}</p>
            </Card>
          ))}
        </div>
      )}

      {/* Edit Profile Modal */}
      <Modal isOpen={isEditing} onClose={() => setIsEditing(false)} title="Edit Freelancer Profile">
        <form onSubmit={(e) => { e.preventDefault(); setIsEditing(false); }} className="space-y-4">
          <Input label="Title" value={profileData.title} onChange={(e) => setProfileData({ ...profileData, title: e.target.value })} />
          <Input label="Hourly Rate ($/hr)" type="number" value={profileData.hourlyRate} onChange={(e) => setProfileData({ ...profileData, hourlyRate: e.target.value })} />
          <Textarea label="Bio" value={profileData.bio} onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })} rows={4} />
          <Button type="submit" className="w-full">Save Changes</Button>
        </form>
      </Modal>
    </div>
  );
}
