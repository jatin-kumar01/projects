import React, { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { Button } from '../../components/ui/Button.jsx';

export default function Login() {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState('freelancer1@skillbid.com');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      const result = await login({ email, password });
      if (result.targetRoute) {
        navigate(result.targetRoute, { replace: true });
      }
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center px-4 py-12">
      <motion.div
        className="w-full max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-gradient-to-tr from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center text-white font-bold text-xl mx-auto mb-4 shadow-lg shadow-indigo-500/25">
            SB
          </div>
          <h1 className="text-3xl font-bold text-white">Welcome Back</h1>
          <p className="text-dark-400 mt-2 text-sm">Sign in to your SkillBid account</p>
        </div>

        <Card className="space-y-6 p-8">
          {error && (
            <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={Mail}
              required
            />

            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={Lock}
              required
            />

            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 text-dark-300">
                <input type="checkbox" className="rounded bg-dark-800 border-dark-700 text-indigo-500" defaultChecked />
                <span>Remember me</span>
              </label>
              <Link to="/forgot-password" className="text-indigo-400 hover:underline">
                Forgot password?
              </Link>
            </div>

            <Button type="submit" className="w-full" isLoading={isLoading} icon={ArrowRight}>
              Sign In
            </Button>
          </form>

          <div className="pt-2 text-center text-xs text-dark-400">
            Don't have an account?{' '}
            <Link to="/register" className="text-indigo-400 font-medium hover:underline">
              Create one
            </Link>
          </div>

          {/* Quick Demo Credentials Box */}
          <div className="p-4 bg-dark-950/80 border border-dark-800 rounded-xl text-xs text-dark-300 space-y-1.5 font-mono">
            <p className="font-bold text-white font-sans">Quick Demo Credentials:</p>
            <p><span className="text-dark-400">Freelancer:</span> freelancer1@skillbid.com</p>
            <p><span className="text-dark-400">Client:</span> client1@skillbid.com</p>
            <p><span className="text-dark-400">Admin:</span> admin@skillbid.com</p>
            <p><span className="text-dark-400">Password:</span> password</p>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
