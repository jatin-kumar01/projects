import React, { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Clock, Briefcase, Sparkles } from 'lucide-react';
import { projectService } from '../../services/projectService.js';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { Link } from 'react-router-dom';

export default function BrowseProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    try {
      const res = await projectService.getProjects({ search, category });
      const data = res.data?.content || res.data || [];
      setProjects(data);
    } catch (error) {
      console.error('Error loading projects:', error);
    } finally {
      setLoading(false);
    }
  }, [search, category]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  return (
    <div className="space-y-8">
      {/* Title Banner */}
      <div className="bg-gradient-to-r from-indigo-900/40 via-violet-900/30 to-dark-900 border border-indigo-500/20 p-8 rounded-2xl shadow-xl backdrop-blur-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white mb-1">Browse Projects & Jobs</h1>
          <p className="text-sm text-dark-300">Discover high-budget engineering opportunities and submit AI-assisted bids.</p>
        </div>
        <Link to="/ai/proposal-generator">
          <Button icon={Sparkles} variant="primary">
            ✨ AI Pitch Assistant
          </Button>
        </Link>
      </div>

      {/* Filter Card */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            placeholder="Search projects by keyword..."
            icon={Search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="w-full bg-dark-900 border border-dark-700 rounded-xl px-4 py-2.5 text-sm text-dark-100 focus:outline-none focus:border-indigo-500"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="Software Engineering">Software Engineering</option>
            <option value="Fullstack Development">Fullstack Development</option>
            <option value="Mobile Development">Mobile Development</option>
            <option value="AI & Machine Learning">AI & Machine Learning</option>
            <option value="DevOps & Cloud">DevOps & Cloud</option>
          </select>
        </div>
      </Card>

      {/* Projects List */}
      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-32 bg-dark-900 rounded-2xl animate-pulse"></div>
          ))}
        </div>
      ) : projects.length > 0 ? (
        <div className="space-y-4">
          {projects.map((project) => (
            <Card key={project.id} className="p-6 space-y-4">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl font-bold text-white hover:text-indigo-400 cursor-pointer">{project.title}</h3>
                    <Badge variant={project.status === 'OPEN' ? 'success' : 'neutral'}>
                      {project.status || 'OPEN'}
                    </Badge>
                  </div>
                  <p className="text-dark-300 text-sm line-clamp-2 leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.requiredSkills?.map((skill, idx) => (
                      <Badge key={idx} variant="primary">
                        {typeof skill === 'string' ? skill : skill.skillName}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="md:text-right space-y-3 md:min-w-max">
                  <div>
                    <p className="text-xs text-dark-400 font-semibold uppercase">Budget Range</p>
                    <p className="text-2xl font-black text-emerald-400">
                      ${project.budgetMin} - ${project.budgetMax}
                    </p>
                  </div>
                  <Link to={`/ai/proposal-generator`}>
                    <Button size="sm" icon={Sparkles} className="w-full">
                      Submit Bid with AI
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="py-16 text-center text-dark-400">
          <p className="text-sm">No project job postings found matching your search query.</p>
        </Card>
      )}
    </div>
  );
}
