import React, { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext.jsx';
import Card from '../../components/Card.jsx';
import Input from '../../components/Input.jsx';
import Button from '../../components/Button.jsx';

export default function Login() {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState('freelancer@skillbid.com');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login({ email, password });
      navigate('/freelancer/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center px-4 py-12">
      <motion.div
        className="w-full max-w-md"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div className="text-center mb-8" variants={itemVariants}>
          <motion.div
            className="w-12 h-12 bg-gradient-to-r from-primary-600 to-primary-500 rounded-xl flex items-center justify-center mx-auto mb-4"
            whileHover={{ rotate: 10 }}
          >
            <span className="text-xl font-bold text-white">S</span>
          </motion.div>
          <h1 className="text-3xl font-bold">Welcome Back</h1>
          <p className="text-dark-400 mt-2">Sign in to your SkillBid account</p>
        </motion.div>

        {/* Card */}
        <Card variant="lg" className="space-y-6" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          {/* Error Alert */}
          {error && (
            <motion.div
              className="p-4 rounded-lg bg-accent-red/10 border border-accent-red/20 text-accent-red text-sm flex gap-3"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <span>✕</span>
              <span>{error}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <motion.div variants={itemVariants}>
              <Input
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={Mail}
                required
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <Input
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={Lock}
                required
              />
            </motion.div>

            <motion.div variants={itemVariants} className="pt-2">
              <Button
                type="submit"
                className="w-full"
                isLoading={isLoading}
                icon={!isLoading ? ArrowRight : undefined}
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>
            </motion.div>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-dark-800"></div>
            <span className="text-xs text-dark-400">Or</span>
            <div className="h-px flex-1 bg-dark-800"></div>
          </div>

          {/* Sign Up Link */}
          <motion.div className="text-center" variants={itemVariants}>
            <p className="text-dark-300 text-sm">
              Don't have an account?{' '}
              <Link to="/register" className="text-primary-400 font-medium hover:text-primary-300 transition-colors">
                Create one
              </Link>
            </p>
          </motion.div>

          {/* Demo Credentials */}
          <motion.div
            className="p-3 bg-dark-800/50 border border-dark-700/50 rounded-lg text-xs text-dark-300 space-y-1"
            variants={itemVariants}
          >
            <p className="font-medium text-dark-200">Demo Credentials:</p>
            <p>
              <span className="text-dark-400">Email:</span> freelancer@skillbid.com
            </p>
            <p>
              <span className="text-dark-400">Pass:</span> password
            </p>
          </motion.div>
        </Card>
      </motion.div>
    </div>
  );
}
