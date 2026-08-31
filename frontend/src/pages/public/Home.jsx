import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Brain, Shield, TrendingUp, Users, Rocket, ArrowRight } from 'lucide-react';
import { Button } from '../../components/ui/Button.jsx';
import { Card } from '../../components/ui/Card.jsx';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const features = [
    {
      icon: Zap,
      title: 'Atomic High-Concurrency Bids',
      description: 'Zero over-bidding backed by single-node Redis Lua scripts and PostgreSQL transactional locking.'
    },
    {
      icon: Brain,
      title: '✨ AI Proposal Synthesizer',
      description: 'Synthesize custom cover letter proposals and milestone estimates automatically with Generative AI.'
    },
    {
      icon: Shield,
      title: 'Automated Escrow Security',
      description: 'Milestone payments locked safely in automated escrow with real-time release status tracking.'
    },
    {
      icon: TrendingUp,
      title: 'Executive Platform Analytics',
      description: 'Deep financial volume tracking, user account moderation, and system security audit trail.'
    },
    {
      icon: Users,
      title: 'Vetted Engineering Pool',
      description: 'Access top software engineers, system architects, and fullstack developers.'
    },
    {
      icon: Rocket,
      title: 'Instant Job Matching',
      description: 'Post jobs and match with qualified freelancers in minutes with real-time WebSocket notifications.'
    }
  ];

  return (
    <div className="min-h-screen bg-dark-950 overflow-hidden text-dark-100">
      {/* Hero Section */}
      <motion.section
        className="relative px-4 py-24 sm:py-36 max-w-7xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Glow Spheres */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-600/20 rounded-full filter blur-3xl opacity-40 pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-violet-600/20 rounded-full filter blur-3xl opacity-30 pointer-events-none"></div>

        <motion.div className="text-center space-y-8 max-w-3xl mx-auto" variants={itemVariants}>
          <motion.div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10"
            variants={itemVariants}
          >
            <span className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></span>
            <span className="text-xs font-semibold text-indigo-300">Enterprise AI Freelance Marketplace 2026</span>
          </motion.div>

          <h1 className="text-5xl sm:text-7xl font-black tracking-tight leading-tight text-white">
            Enterprise <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-300">Skill Bidding</span> Marketplace
          </h1>

          <p className="text-lg text-dark-300 max-w-2xl mx-auto leading-relaxed">
            Connect clients with top engineering talent using high-concurrency atomic bidding and AI-powered proposal synthesis. Built on microservices architecture.
          </p>

          <motion.div className="flex flex-col sm:flex-row justify-center gap-4 pt-4" variants={itemVariants}>
            <Link to="/register">
              <Button size="lg" icon={ArrowRight}>
                Get Started Free
              </Button>
            </Link>
            <Link to="/projects">
              <Button size="lg" variant="outline">
                Browse Projects
              </Button>
            </Link>
          </motion.div>

          {/* Key Platform Stats */}
          <motion.div
            className="grid grid-cols-3 gap-6 pt-12 border-t border-dark-800/80"
            variants={itemVariants}
          >
            {[
              { label: 'Active Users', value: '1,248+' },
              { label: 'Projects Completed', value: '512+' },
              { label: 'Gross Volume', value: '$489K+' }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl font-black text-indigo-400">{stat.value}</div>
                <div className="text-xs font-medium text-dark-400 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        className="px-4 py-20 max-w-7xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div className="text-center mb-16 space-y-2" variants={itemVariants}>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Built for Enterprise Performance</h2>
          <p className="text-dark-400 max-w-xl mx-auto text-sm">
            Everything you need to post jobs, submit AI proposals, and manage milestone payments.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <Card key={i} className="space-y-4">
                <div className="w-12 h-12 bg-gradient-to-tr from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">{feature.title}</h3>
                <p className="text-dark-300 text-sm leading-relaxed">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </motion.section>
    </div>
  );
}
