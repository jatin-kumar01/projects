import React, { useState } from 'react';
import { Plus, Trash2, Tag, Layers } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { Badge } from '../../components/ui/Badge.jsx';

export default function CategorySkillManagement() {
  const [categories, setCategories] = useState(['Software Engineering', 'Fullstack Development', 'Mobile Development', 'AI & Machine Learning', 'DevOps & Cloud']);
  const [skills, setSkills] = useState(['React.js', 'Spring Boot', 'PostgreSQL', 'Docker', 'Redis', 'Python', 'GraphQL', 'Tailwind CSS']);

  const [newCat, setNewCat] = useState('');
  const [newSkill, setNewSkill] = useState('');

  const handleAddCategory = () => {
    if (newCat.trim() && !categories.includes(newCat.trim())) {
      setCategories([...categories, newCat.trim()]);
      setNewCat('');
    }
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-black text-white">Categories & Skill Tags Management</h1>
        <p className="text-xs text-dark-300">Manage platform taxonomies, skill tags, and job categorization.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Categories */}
        <Card className="p-6 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-400" /> Platform Categories
          </h2>
          <div className="flex gap-2">
            <Input placeholder="New Category Name..." value={newCat} onChange={(e) => setNewCat(e.target.value)} />
            <Button icon={Plus} onClick={handleAddCategory}>Add</Button>
          </div>
          <div className="space-y-2 pt-2">
            {categories.map((c, idx) => (
              <div key={idx} className="flex justify-between items-center p-3 bg-dark-950/60 rounded-xl border border-dark-800 text-xs text-white">
                <span>{c}</span>
                <button onClick={() => setCategories(categories.filter(item => item !== c))} className="text-red-400 hover:text-red-300">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </Card>

        {/* Skills */}
        <Card className="p-6 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Tag className="w-5 h-5 text-violet-400" /> Skill Verification Tags
          </h2>
          <div className="flex gap-2">
            <Input placeholder="New Skill Tag..." value={newSkill} onChange={(e) => setNewSkill(e.target.value)} />
            <Button icon={Plus} onClick={handleAddSkill}>Add</Button>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {skills.map((s, idx) => (
              <Badge key={idx} variant="primary" className="py-1 gap-2">
                {s}
                <button onClick={() => setSkills(skills.filter(item => item !== s))} className="hover:text-red-300">×</button>
              </Badge>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
