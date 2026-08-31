import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, Brain, Shield, TrendingUp, Users, Rocket,
  BarChart3, Lock, Gauge, MessageSquare, Briefcase, Award
} from 'lucide-react';
import Card from '../../components/Card.jsx';

const Features = () => {
  const features = [
    {
      icon: Zap,
      title: 'Atomic Bidding System',
      description: 'Zero over-bidding with Redis Lua scripts ensuring perfect concurrency and fair allocation'
    },
    {
      icon: Brain,
      title: 'AI Proposal Generator',
      description: 'Automatically generate customized proposals tailored to project requirements'
    },
    {
      icon: Shield,
      title: 'Secure Escrow',
      description: 'Milestone-based payments with automatic escrow management and dispute resolution'
    },
    {
      icon: TrendingUp,
      title: 'Real-time Analytics',
      description: 'Track earnings, project performance, and market trends with live dashboards'
    },
    {
      icon: Users,
      title: 'Expert Talent Pool',
      description: 'Access vetted professionals across 50+ specialized skill categories'
    },
    {
      icon: Rocket,
      title: 'Fast Matching',
      description: 'AI-powered algorithm matches projects with perfect-fit freelancers in seconds'
    },
    {
      icon: BarChart3,
      title: 'Advanced Reporting',
      description: 'Comprehensive reports, invoice generation, and payment analytics'
    },
    {
      icon: Lock,
      title: 'Enterprise Security',
      description: 'Bank-level encryption, 2FA, and compliance with international standards'
    },
    {
      icon: Gauge,
      title: 'Quality Metrics',
      description: 'Automated QA checks and performance monitoring throughout project lifecycle'
    },
    {
      icon: MessageSquare,
      title: 'Real-time Chat',
      description: 'Integrated messaging with file sharing and project collaboration tools'
    },
    {
      icon: Briefcase,
      title: 'Portfolio Management',
      description: 'Showcase work with portfolios, case studies, and client testimonials'
    },
    {
      icon: Award,
      title: 'Skills Verification',
      description: 'Certification system with skill assessments and achievement badges'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-dark-950">
      {/* Header */}
      <motion.section
        className="px-4 py-24 container-premium"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h1 className="text-5xl font-bold gradient-text">Powerful Features</h1>
          <p className="text-xl text-dark-300">
            Enterprise-grade tools designed to streamline your freelancing and hiring experience
          </p>
        </div>
      </motion.section>

      {/* Features Grid */}
      <motion.section
        className="px-4 py-20 container-premium"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ y: -8 }}
              >
                <Card className="h-full space-y-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-700 rounded-lg flex items-center justify-center">
                    <Icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="text-dark-300 text-sm">{feature.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* How It Works */}
      <motion.section
        className="px-4 py-20 bg-dark-900 container-premium"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">How SkillBid Works</h2>
          <p className="text-dark-300 max-w-2xl mx-auto">
            Simple, transparent, and efficient workflow for both clients and freelancers
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {[
            {
              step: '1',
              title: 'Post or Browse',
              description: 'Clients post projects or freelancers browse available work'
            },
            {
              step: '2',
              title: 'AI Matching',
              description: 'Our algorithm matches projects with perfect-fit professionals'
            },
            {
              step: '3',
              title: 'Secure Agreement',
              description: 'Terms confirmed with automated escrow and milestone tracking'
            },
            {
              step: '4',
              title: 'Complete & Earn',
              description: 'Deliver work and receive instant payments with reviews'
            }
          ].map((item, i) => (
            <div key={i} className="text-center">
              <motion.div
                className="w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-700 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-white"
                whileHover={{ scale: 1.1 }}
              >
                {item.step}
              </motion.div>
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-dark-300 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
};

export default Features;
