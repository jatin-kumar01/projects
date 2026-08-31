import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Brain, Shield, TrendingUp, Users, Rocket } from 'lucide-react';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';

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
      title: 'Atomic Bidding',
      description: 'Zero over-bidding backed by single-node Redis Lua scripts for perfect concurrency.'
    },
    {
      icon: Brain,
      title: 'AI Proposals',
      description: 'Synthesize customized cover letters automatically with intelligent recommendations.'
    },
    {
      icon: Shield,
      title: 'Secure Escrow',
      description: 'Milestone payments locked safely in automated escrow with real-time tracking.'
    },
    {
      icon: TrendingUp,
      title: 'Analytics',
      description: 'Deep insights into your project performance and bidding history.'
    },
    {
      icon: Users,
      title: 'Talent Pool',
      description: 'Access vetted engineers across 50+ specialized skill categories.'
    },
    {
      icon: Rocket,
      title: 'Launch Fast',
      description: 'Deploy projects in hours with our streamlined matching algorithm.'
    }
  ];

  return (
    <div className="min-h-screen bg-dark-950 overflow-hidden">
      {/* Hero Section */}
      <motion.section
        className="relative px-4 py-20 sm:py-32 container-premium"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Gradient Background */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary-600/20 rounded-full filter blur-3xl opacity-40"></div>
          <div className="absolute bottom-0 right-0 w-72 h-72 bg-primary-500/10 rounded-full filter blur-3xl opacity-30"></div>
        </div>

        <motion.div className="text-center space-y-8 max-w-3xl mx-auto" variants={itemVariants}>
          <motion.div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary-500/20 bg-primary-500/10"
            variants={itemVariants}
          >
            <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse"></span>
            <span className="text-xs font-medium text-primary-300">Enterprise-Grade Marketplace</span>
          </motion.div>

          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight leading-tight">
            <span className="gradient-text">Enterprise Bidding</span>
            {' '}& Skill-Matching Marketplace
          </h1>

          <p className="text-lg text-dark-300 max-w-2xl mx-auto leading-relaxed">
            Connect clients with top engineering talent using high-concurrency atomic bidding and AI-powered proposal synthesis. Built for scale.
          </p>

          <motion.div className="flex flex-col sm:flex-row justify-center gap-4 pt-4" variants={itemVariants}>
            <Link to="/register">
              <Button size="lg" variant="primary">
                Get Started Free
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline">
                Browse Projects
              </Button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-3 gap-6 pt-12"
            variants={itemVariants}
          >
            {[
              { label: 'Active Users', value: '50K+' },
              { label: 'Projects Posted', value: '10K+' },
              { label: 'Avg. Award Time', value: '4 hrs' }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl font-bold text-primary-400">{stat.value}</div>
                <div className="text-xs text-dark-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Features Grid */}
      <motion.section
        className="px-4 py-20 container-premium"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div className="text-center mb-16" variants={itemVariants}>
          <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
          <p className="text-dark-300 max-w-2xl mx-auto">
            Everything you need to manage, bid on, and execute projects at enterprise scale
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <Card
                key={i}
                variant="default"
                className="space-y-4 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-700 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                <p className="text-dark-300 text-sm leading-relaxed">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="px-4 py-20 container-premium"
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <Card variant="lg" className="bg-gradient-to-r from-primary-600/20 to-primary-700/20 border-primary-500/30 text-center space-y-6">
          <h2 className="text-3xl font-bold">Ready to Transform Your Hiring?</h2>
          <p className="text-dark-300 max-w-xl mx-auto">
            Join hundreds of companies already using SkillBid to find, hire, and manage top talent.
          </p>
          <Link to="/register">
            <Button size="lg" variant="primary">
              Start Free Trial
            </Button>
          </Link>
        </Card>
      </motion.section>
    </div>
  );
}
